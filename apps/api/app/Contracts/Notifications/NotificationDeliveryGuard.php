<?php

declare(strict_types=1);

namespace App\Contracts\Notifications;

use App\Models\NotificationOutbox;

interface NotificationDeliveryGuard
{
    /**
     * Return a stable denial code when delivery is not explicitly authorized.
     * Return null only when consent, recipient verification, privacy and numeric
     * rate-limit policy have all been verified by the active guard.
     *
     * @param array<string, mixed> $payload
     */
    public function denialCode(NotificationOutbox $notification, string $destination, array $payload): ?string;
}
