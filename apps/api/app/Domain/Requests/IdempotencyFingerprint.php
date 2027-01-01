<?php

declare(strict_types=1);

namespace App\Domain\Requests;

use InvalidArgumentException;
use JsonException;

final readonly class IdempotencyFingerprint
{
    public function __construct(
        private string $secret,
        private string $version,
    ) {
        if (strlen($this->secret) < 32) {
            throw new InvalidArgumentException('The idempotency fingerprint key must contain at least 32 bytes.');
        }

        if ($this->version === '') {
            throw new InvalidArgumentException('A fingerprint canonicalization/key version is required.');
        }
    }

    public function hashKey(string $rawIdempotencyKey): string
    {
        if ($rawIdempotencyKey === '') {
            throw new InvalidArgumentException('An idempotency key cannot be empty.');
        }

        return hash('sha256', $rawIdempotencyKey);
    }

    /**
     * @param array<string, mixed> $normalizedPayload
     *
     * @throws JsonException
     */
    public function fingerprint(array $normalizedPayload): string
    {
        $canonical = $this->canonicalize($normalizedPayload);
        $json = json_encode(
            $canonical,
            JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRESERVE_ZERO_FRACTION,
        );

        return hash_hmac('sha256', $json, $this->secret);
    }

    public function version(): string
    {
        return $this->version;
    }

    private function canonicalize(mixed $value): mixed
    {
        if (! is_array($value)) {
            return $value;
        }

        if (array_is_list($value)) {
            return array_map(fn (mixed $item): mixed => $this->canonicalize($item), $value);
        }

        $normalized = $value;
        ksort($normalized, SORT_STRING);

        foreach ($normalized as $key => $item) {
            $normalized[$key] = $this->canonicalize($item);
        }

        return $normalized;
    }
}
