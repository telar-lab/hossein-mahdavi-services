<?php

declare(strict_types=1);

namespace App\Http\Controllers\Api\V1;

use App\Domain\Requests\RequestTransitionPolicy;
use App\Enums\RequestStatus;
use App\Models\RequestStatusHistory;
use App\Models\ServiceRequest;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

final class AdminServiceRequestController
{
    public function __construct(private readonly RequestTransitionPolicy $transitionPolicy) {}

    public function index(Request $request): JsonResponse
    {
        $query = $request->query();
        $allowed = ['page', 'per_page', 'search', 'status', 'service_id', 'created_from', 'created_to', 'sort_by', 'sort_direction'];
        $unknown = array_values(array_diff(array_keys($query), $allowed));
        if ($unknown !== []) return $this->error('Unsupported query parameter.', 'INVALID_QUERY_PARAMETER', 422);

        $validated = Validator::make($query, [
            'page' => ['sometimes', 'integer', 'min:1'],
            'per_page' => ['sometimes', 'integer', 'min:1', 'max:100'],
            'search' => ['sometimes', 'string'],
            'status' => ['sometimes', 'in:new,reviewing,contact_needed,in_progress,completed,cancelled'],
            'service_id' => ['sometimes', 'integer', 'min:1'],
            'created_from' => ['sometimes', 'date'],
            'created_to' => ['sometimes', 'date', 'after:created_from'],
            'sort_by' => ['sometimes', 'in:created_at,full_name,status'],
            'sort_direction' => ['sometimes', 'in:asc,desc'],
        ])->validate();

        $builder = ServiceRequest::query();
        if (isset($validated['search']) && trim($validated['search']) !== '') {
            $term = trim($validated['search']);
            $builder->where(fn (Builder $nested) => $nested->where('full_name', 'like', '%'.$term.'%')->orWhere('normalized_phone', 'like', '%'.$term.'%'));
        }
        if (isset($validated['status'])) $builder->where('status', $validated['status']);
        if (isset($validated['service_id'])) $builder->where('service_id', $validated['service_id']);
        if (isset($validated['created_from'])) $builder->where('created_at', '>=', $validated['created_from']);
        if (isset($validated['created_to'])) $builder->where('created_at', '<', $validated['created_to']);

        $paginator = $builder
            ->orderBy($validated['sort_by'] ?? 'created_at', $validated['sort_direction'] ?? 'desc')
            ->orderBy('id', 'desc')
            ->paginate((int) ($validated['per_page'] ?? 10))
            ->withQueryString();

        return $this->privateJson([
            'success' => true,
            'data' => $paginator->getCollection()->map(fn (ServiceRequest $record): array => $this->listItem($record))->values(),
            'meta' => ['pagination' => [
                'page' => $paginator->currentPage(),
                'per_page' => $paginator->perPage(),
                'total' => $paginator->total(),
                'last_page' => $paginator->lastPage(),
            ]],
        ]);
    }

    public function show(string $id): JsonResponse
    {
        $record = ServiceRequest::query()->findOrFail($id);
        return $this->privateJson(['success' => true, 'data' => [
            ...$this->listItem($record),
            'address' => $record->address,
            'description' => $record->description,
            'preferred_contact_time' => $record->preferred_contact_time,
        ]]);
    }

    public function changeStatus(Request $request, string $id): JsonResponse
    {
        $unknown = array_values(array_diff(array_keys($request->json()->all()), ['status', 'note']));
        if ($unknown !== []) return $this->error('Unsupported request field.', 'VALIDATION_ERROR', 422);

        $validated = $request->validate([
            'status' => ['required', 'in:new,reviewing,contact_needed,in_progress,completed,cancelled'],
            'note' => ['nullable', 'string'],
        ]);
        $target = RequestStatus::from($validated['status']);
        $actor = $request->user();

        $result = DB::transaction(function () use ($id, $target, $validated, $actor): array {
            $record = ServiceRequest::query()->lockForUpdate()->findOrFail($id);
            $current = $record->status;
            if (! $this->transitionPolicy->allows($current, $target)) return ['conflict' => true];

            $record->status = $target;
            $record->save();
            $event = RequestStatusHistory::query()->create([
                'service_request_id' => $record->id,
                'actor_type' => 'admin',
                'actor_user_id' => $actor->id,
                'actor_label_snapshot' => 'مدیر',
                'old_status' => $current,
                'new_status' => $target,
                'note' => $validated['note'] ?? null,
                'created_at' => now(),
            ]);

            return ['conflict' => false, 'record' => $record->fresh(), 'event' => $event];
        });

        if ($result['conflict']) return $this->error('The requested status transition is not allowed.', 'INVALID_STATUS_TRANSITION', 409);

        return $this->privateJson(['success' => true, 'data' => [
            'id' => (string) $result['record']->id,
            'status' => $result['record']->status->value,
            'history_event' => $this->historyItem($result['event']),
        ]]);
    }

    public function history(Request $request, string $id): JsonResponse
    {
        ServiceRequest::query()->findOrFail($id);
        $query = $request->query();
        $unknown = array_values(array_diff(array_keys($query), ['page', 'per_page']));
        if ($unknown !== []) return $this->error('Unsupported query parameter.', 'INVALID_QUERY_PARAMETER', 422);

        $validated = Validator::make($query, [
            'page' => ['sometimes', 'integer', 'min:1'],
            'per_page' => ['sometimes', 'integer', 'min:1', 'max:100'],
        ])->validate();

        $perPage = (int) ($validated['per_page'] ?? 10);
        $page = (int) ($validated['page'] ?? 1);
        $paginator = RequestStatusHistory::query()
            ->where('service_request_id', $id)
            ->orderBy('created_at', 'desc')
            ->orderBy('id', 'desc')
            ->paginate($perPage, ['*'], 'page', $page);

        return $this->privateJson([
            'success' => true,
            'data' => $paginator->getCollection()->map(fn (RequestStatusHistory $event): array => $this->historyItem($event))->values(),
            'meta' => ['pagination' => [
                'page' => $paginator->currentPage(),
                'per_page' => $paginator->perPage(),
                'total' => $paginator->total(),
                'last_page' => $paginator->lastPage(),
            ]],
        ]);
    }

    public function dashboard(): JsonResponse
    {
        return DB::transaction(function (): JsonResponse {
            $counts = ServiceRequest::query()
                ->selectRaw('status, COUNT(*) AS aggregate')
                ->groupBy('status')
                ->pluck('aggregate', 'status');
            $total = (int) ServiceRequest::query()->count();
            $recent = ServiceRequest::query()
                ->orderBy('created_at', 'desc')
                ->orderBy('id', 'desc')
                ->limit(10)
                ->get()
                ->map(fn (ServiceRequest $record): array => $this->listItem($record))
                ->values();

            return $this->privateJson(['success' => true, 'data' => [
                'summary' => [
                    'total_requests' => $total,
                    'new_requests' => (int) ($counts['new'] ?? 0),
                    'reviewing_requests' => (int) ($counts['reviewing'] ?? 0),
                    'in_progress_requests' => (int) ($counts['in_progress'] ?? 0),
                    'completed_requests' => (int) ($counts['completed'] ?? 0),
                ],
                'recent_requests' => $recent,
                'generated_at' => now()->toISOString(),
            ]]);
        });
    }

    private function listItem(ServiceRequest $record): array
    {
        return [
            'id' => (string) $record->id,
            'request_reference' => $record->request_reference,
            'full_name' => $record->full_name,
            'phone' => $record->normalized_phone,
            'service_id' => (string) $record->service_id,
            'service_title' => $record->service_title_snapshot,
            'city' => $record->city,
            'area' => $record->area,
            'created_at' => $record->created_at->toISOString(),
            'status' => $record->status->value,
        ];
    }

    private function historyItem(RequestStatusHistory $event): array
    {
        return [
            'id' => (string) $event->id,
            'old_status' => $event->old_status?->value,
            'new_status' => $event->new_status->value,
            'actor_type' => $event->actor_type,
            'actor_user_id' => $event->actor_user_id === null ? null : (string) $event->actor_user_id,
            'actor_label_snapshot' => $event->actor_label_snapshot,
            'note' => $event->note,
            'created_at' => $event->created_at->toISOString(),
        ];
    }

    private function privateJson(array $payload): JsonResponse
    {
        return response()->json($payload)->header('Cache-Control', 'private, no-store');
    }

    private function error(string $message, string $code, int $status): JsonResponse
    {
        return $this->privateJson(['success' => false, 'message' => $message, 'code' => $code])->setStatusCode($status);
    }
}
