<?php

declare(strict_types=1);

namespace App\Contracts\Notifications;

use App\Data\Notifications\NotificationSendResult;

interface NotificationProvider
{
    public function key(): string;

    /**
     * A provider must guarantee that repeated sends with the same idempotency key
     * cannot create duplicate deliveries before the worker is allowed to dispatch.
     */
    public function supportsIdempotency(): bool;

    public function send(string $destination, string $body, string $idempotencyKey): NotificationSendResult;
}
