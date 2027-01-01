<?php

declare(strict_types=1);

use App\Http\Controllers\Api\V1\AdminServiceRequestController;
use App\Http\Controllers\Api\V1\ArticleController;
use App\Http\Controllers\Api\V1\AuthController;
use App\Http\Controllers\Api\V1\PortfolioController;
use App\Http\Controllers\Api\V1\NotificationController;
use App\Http\Controllers\Api\V1\MediaController;
use App\Http\Controllers\Api\V1\PublicServiceRequestController;
use App\Http\Controllers\Api\V1\ServiceController;
use App\Http\Controllers\Api\V1\SettingsController;
use Illuminate\Support\Facades\Route;

Route::middleware('web')->group(function (): void {
    Route::get('/auth/csrf-cookie', [AuthController::class, 'csrfCookie']);
    Route::post('/auth/admin/login', [AuthController::class, 'login']);
    Route::post('/auth/logout', [AuthController::class, 'logout'])->middleware(['auth:sanctum', 'active.admin', 'audit.admin.mutations']);
});

Route::get('/services', [ServiceController::class, 'publicIndex']);
Route::get('/services/{slug}', [ServiceController::class, 'publicShow']);
Route::get('/service-categories', [ServiceController::class, 'publicCategories']);
Route::get('/articles', [ArticleController::class, 'publicIndex']);
Route::get('/articles/{slug}', [ArticleController::class, 'publicShow']);
Route::get('/article-categories', [ArticleController::class, 'publicCategories']);
Route::get('/portfolio', [PortfolioController::class, 'publicIndex']);
Route::get('/portfolio/{slug}', [PortfolioController::class, 'publicShow']);
Route::get('/settings/public', [SettingsController::class, 'publicShow']);
Route::post('/service-requests', [PublicServiceRequestController::class, 'store']);

Route::middleware(['auth:sanctum', 'active.admin', 'audit.admin.mutations'])->prefix('admin')->group(function (): void {
    Route::get('/dashboard', [AdminServiceRequestController::class, 'dashboard']);
    Route::get('/settings', [SettingsController::class, 'adminShow']);
    Route::patch('/settings', [SettingsController::class, 'update']);

    Route::post('/media', [MediaController::class, 'upload']);
    Route::get('/notification-settings', [NotificationController::class, 'settings']);
    Route::patch('/notification-settings', [NotificationController::class, 'updateSettings']);
    Route::post('/notification-settings/test-connection', [NotificationController::class, 'testConnection']);
    Route::get('/notification-templates', [NotificationController::class, 'templates']);
    Route::get('/notification-recipients', [NotificationController::class, 'recipients']);
    Route::post('/notification-recipients', [NotificationController::class, 'createRecipient']);
    Route::post('/notification-recipients/{id}/verify', [NotificationController::class, 'verifyRecipient'])->whereNumber('id');
    Route::patch('/notification-recipients/{id}', [NotificationController::class, 'updateRecipient'])->whereNumber('id');
    Route::get('/notifications', [NotificationController::class, 'notifications']);
    Route::get('/notifications/{id}', [NotificationController::class, 'notification'])->whereNumber('id');
    Route::post('/notifications/{id}/retry', [NotificationController::class, 'retry'])->whereNumber('id');
    Route::post('/notifications/{id}/resend', [NotificationController::class, 'resend'])->whereNumber('id');
    Route::post('/notifications/test', [NotificationController::class, 'testSend']);

    Route::get('/services', [ServiceController::class, 'adminIndex']);
    Route::post('/services', [ServiceController::class, 'store']);
    Route::get('/services/{id}', [ServiceController::class, 'adminShow'])->whereNumber('id');
    Route::patch('/services/{id}', [ServiceController::class, 'update'])->whereNumber('id');
    Route::post('/services/{id}/publish', [ServiceController::class, 'publish'])->whereNumber('id');
    Route::post('/services/{id}/unpublish', [ServiceController::class, 'unpublish'])->whereNumber('id');
    Route::post('/services/{id}/archive', [ServiceController::class, 'archive'])->whereNumber('id');
    Route::patch('/services/{id}/activation', [ServiceController::class, 'activation'])->whereNumber('id');
    Route::get('/service-categories', [ServiceController::class, 'adminCategories']);

    Route::get('/articles', [ArticleController::class, 'adminIndex']);
    Route::post('/articles', [ArticleController::class, 'store']);
    Route::get('/articles/{id}', [ArticleController::class, 'adminShow'])->whereNumber('id');
    Route::patch('/articles/{id}', [ArticleController::class, 'update'])->whereNumber('id');
    Route::post('/articles/{id}/submit-for-technical-review', [ArticleController::class, 'submitForTechnicalReview'])->whereNumber('id');
    Route::get('/articles/{id}/technical-reviews', [ArticleController::class, 'technicalReviewHistory'])->whereNumber('id');
    Route::post('/articles/{id}/technical-reviews', [ArticleController::class, 'recordTechnicalReview'])->whereNumber('id');
    Route::post('/articles/{id}/technical-reviews/{reviewId}/withdraw', [ArticleController::class, 'withdrawTechnicalReview'])->whereNumber('id')->whereNumber('reviewId');
    Route::post('/articles/{id}/editorial-approval', [ArticleController::class, 'approveEditorial'])->whereNumber('id');
    Route::post('/articles/{id}/publish', [ArticleController::class, 'publish'])->whereNumber('id');
    Route::post('/articles/{id}/unpublish', [ArticleController::class, 'unpublish'])->whereNumber('id');
    Route::post('/articles/{id}/archive', [ArticleController::class, 'archive'])->whereNumber('id');
    Route::get('/article-categories', [ArticleController::class, 'adminCategories']);

    Route::get('/portfolio', [PortfolioController::class, 'adminIndex']);
    Route::post('/portfolio', [PortfolioController::class, 'store']);
    Route::get('/portfolio/{id}', [PortfolioController::class, 'adminShow'])->whereNumber('id');
    Route::patch('/portfolio/{id}', [PortfolioController::class, 'update'])->whereNumber('id');
    Route::post('/portfolio/{id}/publish', [PortfolioController::class, 'publish'])->whereNumber('id');
    Route::post('/portfolio/{id}/unpublish', [PortfolioController::class, 'unpublish'])->whereNumber('id');
    Route::post('/portfolio/{id}/archive', [PortfolioController::class, 'archive'])->whereNumber('id');
    Route::post('/portfolio/{id}/images', [PortfolioController::class, 'attachImage'])->whereNumber('id');
    Route::patch('/portfolio/{id}/images/{imageId}', [PortfolioController::class, 'updateImage'])->whereNumber('id');
    Route::delete('/portfolio/{id}/images/{imageId}', [PortfolioController::class, 'detachImage'])->whereNumber('id');

    Route::get('/service-requests', [AdminServiceRequestController::class, 'index']);
    Route::get('/service-requests/{id}', [AdminServiceRequestController::class, 'show'])->whereNumber('id');
    Route::patch('/service-requests/{id}/status', [AdminServiceRequestController::class, 'changeStatus'])->whereNumber('id');
    Route::get('/service-requests/{id}/history', [AdminServiceRequestController::class, 'history'])->whereNumber('id');
});

Route::middleware(['auth:sanctum', 'active.admin'])->get('/auth/me', [AuthController::class, 'me']);
