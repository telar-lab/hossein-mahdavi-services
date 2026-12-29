<?php

declare(strict_types=1);

namespace App\Data\Notifications;

use InvalidArgumentException;

final readonly class NotificationSendResult
{
    public function __construct(
        public ?string $providerMessageId,
        public string $safeResultCode = 'ACCEPTED',
    ) {
        if (preg_match('/^[A-Z0-9_]{1,80}$/', $safeResultCode) !== 1) {
            throw new InvalidArgumentException('Provider result codes must be safe identifiers.');
        }
        if ($providerMessageId !== null && (strlen($providerMessageId) > 255 || preg_match('/[\r\n]/', $providerMessageId) === 1)) {
            throw new InvalidArgumentException('Provider message identifiers are invalid.');
        }
    }
}
