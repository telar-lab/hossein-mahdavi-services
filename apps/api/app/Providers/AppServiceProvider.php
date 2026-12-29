<?php

declare(strict_types=1);

namespace App\Providers;

use App\Contracts\Notifications\NotificationDeliveryGuard;
use App\Services\Notifications\FailClosedNotificationDeliveryGuard;
use App\Services\Notifications\NotificationProviderRegistry;
use Illuminate\Support\ServiceProvider;

final class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->app->singleton(NotificationProviderRegistry::class, fn (): NotificationProviderRegistry => new NotificationProviderRegistry([]));
        $this->app->singleton(NotificationDeliveryGuard::class, FailClosedNotificationDeliveryGuard::class);
    }

    public function boot(): void {}
}
