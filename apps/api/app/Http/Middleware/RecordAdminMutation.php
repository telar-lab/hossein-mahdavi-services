<?php

declare(strict_types=1);

namespace App\Http\Middleware;

use App\Models\AuditEvent;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;
use Illuminate\Http\Exceptions\HttpResponseException;
use Throwable;

final class RecordAdminMutation
{
    public function handle(Request $request, Closure $next): Response
    {
        $route = $request->route();
        $routeUri = $route?->uri() ?? '';

        if (
            ! str_starts_with($routeUri, 'api/v1/admin/')
            || ! in_array($request->method(), ['POST', 'PUT', 'PATCH', 'DELETE'], true)
            || $request->user()?->role !== 'admin'
        ) {
            return $next($request);
        }

        DB::beginTransaction();
        try {
            $response = $next($request);
            $outcome = $response->getStatusCode() < 400 ? 'success' : 'blocked';

            if ($outcome === 'blocked') {
                DB::rollBack();
                DB::beginTransaction();
            }

            $this->record($request, $response->getStatusCode(), $outcome);
            DB::commit();

            return $response;
        } catch (ValidationException $exception) {
            $this->rollbackCurrent();
            $this->recordInNewTransaction($request, 422, 'blocked');
            throw $exception;
        } catch (HttpResponseException $exception) {
            $status = $exception->getResponse()->getStatusCode();
            $this->rollbackCurrent();
            $this->recordInNewTransaction($request, $status, 'blocked');
            throw $exception;
        } catch (HttpExceptionInterface $exception) {
            $status = $exception->getStatusCode();
            $this->rollbackCurrent();
            $this->recordInNewTransaction($request, $status, 'blocked');
            throw $exception;
        } catch (Throwable $exception) {
            $this->rollbackCurrent();
            $this->recordInNewTransaction($request, 500, 'error');
            throw $exception;
        }
    }

    private function rollbackCurrent(): void
    {
        if (DB::transactionLevel() > 0) DB::rollBack();
    }

    private function recordInNewTransaction(Request $request, int $status, string $outcome): void
    {
        DB::beginTransaction();
        try {
            $this->record($request, $status, $outcome);
            DB::commit();
        } catch (Throwable $exception) {
            if (DB::transactionLevel() > 0) DB::rollBack();
            throw $exception;
        }
    }

    private function record(Request $request, int $status, string $outcome): void
    {
        $route = $request->route();
        $routeUri = $route?->uri() ?? 'api/v1/admin/unknown';
        $segments = explode('/', $routeUri);
        $resourceType = $segments[3] ?? 'admin';
        $resourceId = $route?->parameter('id') ?? $route?->parameter('imageId');
        $fieldNames = array_values(array_map('strval', array_keys($request->json()->all())));
        sort($fieldNames);

        AuditEvent::query()->create([
            'actor_user_id' => $request->user()?->id,
            'event_key' => 'admin.mutation.'.$outcome,
            'resource_type' => $resourceType,
            'resource_id' => $resourceId === null ? null : (string) $resourceId,
            'outcome' => $outcome,
            'metadata' => [
                'method' => $request->method(),
                'route_template' => $routeUri,
                'http_status' => $status,
                'field_names' => $fieldNames,
            ],
            'created_at' => now(),
        ]);
    }
}
