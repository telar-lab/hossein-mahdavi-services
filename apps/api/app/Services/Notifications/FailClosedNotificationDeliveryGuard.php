<?php

declare(strict_types=1);

namespace App\Services\Notifications;

use App\Contracts\Notifications\NotificationDeliveryGuard;
use App\Models\NotificationOutbox;

final class FailClosedNotificationDeliveryGuard implements NotificationDeliveryGuard
{
    /**
     * No approved consent/retention/rate-limit policy exists yet.
     * This default prevents every real delivery until an approved guard is supplied.
     *
     * @param array<string, mixed> $payload
     */
    public function denialCode(NotificationOutbox $notification, string $destination, array $payload): ?string
    {
        return 'DELIVERY_POLICY_NOT_APPROVED';
    }
}
