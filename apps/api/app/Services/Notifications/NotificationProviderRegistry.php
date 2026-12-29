<?php

declare(strict_types=1);

namespace App\Services\Notifications;

use App\Contracts\Notifications\NotificationProvider;
use InvalidArgumentException;

final class NotificationProviderRegistry
{
    /** @var array<string, NotificationProvider> */
    private array $providers = [];

    /** @param iterable<NotificationProvider> $providers */
    public function __construct(iterable $providers = [])
    {
        foreach ($providers as $provider) {
            $key = $provider->key();
            if ($key === '' || isset($this->providers[$key])) {
                throw new InvalidArgumentException('Notification provider keys must be unique and non-empty.');
            }
            $this->providers[$key] = $provider;
        }
    }

    public function get(string $key): ?NotificationProvider
    {
        return $this->providers[$key] ?? null;
    }
}
