<?php

declare(strict_types=1);

namespace App\Exceptions\Notifications;

use InvalidArgumentException;
use RuntimeException;

final class NotificationProviderException extends RuntimeException
{
    public readonly string $safeResultCode;

    public function __construct(
        string $safeResultCode,
        public readonly bool $retryable,
    ) {
        if (preg_match('/^[A-Z0-9_]{1,80}$/', $safeResultCode) !== 1) {
            throw new InvalidArgumentException('Provider result codes must be safe identifiers.');
        }
        $this->safeResultCode = $safeResultCode;
        parent::__construct($safeResultCode);
    }
}
