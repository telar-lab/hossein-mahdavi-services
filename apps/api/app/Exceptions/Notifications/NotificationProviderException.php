<?php

declare(strict_types=1);

namespace App\Exceptions\Notifications;

use RuntimeException;

final class NotificationProviderException extends RuntimeException
{
    public function __construct(
        public readonly string $safeResultCode,
        public readonly bool $retryable,
    ) {
        parent::__construct($safeResultCode);
    }
}
