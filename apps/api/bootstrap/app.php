<?php

declare(strict_types=1);

use App\Http\Middleware\EnsureActiveAdmin;
use App\Http\Middleware\EnsureProductionAdminSessionConfigured;
use App\Http\Middleware\RecordAdminMutation;
use Illuminate\Auth\AuthenticationException;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(api: __DIR__.'/../routes/api.php', commands: __DIR__.'/../routes/console.php', health: '/up', apiPrefix: 'api/v1')
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->statefulApi();
        $middleware->alias([
            'active.admin' => EnsureActiveAdmin::class,
            'admin.session.security' => EnsureProductionAdminSessionConfigured::class,
            'audit.admin.mutations' => RecordAdminMutation::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->shouldRenderJsonWhen(fn (Request $request): bool => $request->is('api/*') || $request->expectsJson());
        $exceptions->render(function (ValidationException $exception, Request $request) {
            if (! $request->is('api/*')) return null;
            return response()->json(['success' => false, 'message' => 'The submitted data is invalid.', 'code' => 'VALIDATION_ERROR', 'errors' => $exception->errors()], 422);
        });
        $exceptions->render(function (AuthenticationException $exception, Request $request) {
            if (! $request->is('api/*')) return null;
            return response()->json(['success' => false, 'message' => 'Authentication is required.', 'code' => 'UNAUTHENTICATED'], 401);
        });
        $exceptions->render(function (ModelNotFoundException $exception, Request $request) {
            if (! $request->is('api/*')) return null;
            return response()->json(['success' => false, 'message' => 'The requested resource was not found.', 'code' => 'NOT_FOUND'], 404);
        });
    })->create();
