<?php

declare(strict_types=1);

namespace App\Data\Notifications;

final readonly class NotificationSendResult
{
    public function __construct(
        public ?string $providerMessageId,
        public string $safeResultCode = 'ACCEPTED',
    ) {}
}
