<?php

declare(strict_types=1);

use App\Http\Controllers\Api\V1\AdminServiceRequestController;
use App\Http\Controllers\Api\V1\AuthController;
use App\Http\Controllers\Api\V1\PublicServiceRequestController;\nuse App\Http\Controllers\Api\V1\ServiceController;
use Illuminate\Support\Facades\Route;

Route::middleware('web')->group(function (): void {
    Route::get('/auth/csrf-cookie', [AuthController::class, 'csrfCookie']);
    Route::post('/auth/admin/login', [AuthController::class, 'login']);
    Route::post('/auth/logout', [AuthController::class, 'logout'])->middleware(['auth:sanctum', 'active.admin']);
});

Route::get('/services', [ServiceController::class, 'publicIndex']);\nRoute::get('/services/{slug}', [ServiceController::class, 'publicShow']);\nRoute::get('/service-categories', [ServiceController::class, 'publicCategories']);\nRoute::post('/service-requests', [PublicServiceRequestController::class, 'store']);

Route::middleware(['auth:sanctum', 'active.admin'])->prefix('admin')->group(function (): void {
    Route::get('/dashboard', [AdminServiceRequestController::class, 'dashboard']);
    Route::get('/service-requests', [AdminServiceRequestController::class, 'index']);
    Route::get('/service-requests/{id}', [AdminServiceRequestController::class, 'show'])->whereNumber('id');
    Route::patch('/service-requests/{id}/status', [AdminServiceRequestController::class, 'changeStatus'])->whereNumber('id');
    Route::get('/service-requests/{id}/history', [AdminServiceRequestController::class, 'history'])->whereNumber('id');
});

Route::middleware(['auth:sanctum', 'active.admin'])->get('/auth/me', [AuthController::class, 'me']);
