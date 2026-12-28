<?php

declare(strict_types=1);

namespace Tests\Unit;

use App\Domain\Requests\IdempotencyFingerprint;
use InvalidArgumentException;
use PHPUnit\Framework\TestCase;

final class IdempotencyFingerprintTest extends TestCase
{
    private const SECRET = '0123456789abcdef0123456789abcdef';

    public function test_associative_key_order_does_not_change_fingerprint(): void
    {
        $fingerprinter = new IdempotencyFingerprint(self::SECRET, 'v1');

        $first = $fingerprinter->fingerprint([
            'full_name' => 'نمونه',
            'address' => ['city' => 'ساری', 'area' => 'مرکز'],
        ]);
        $second = $fingerprinter->fingerprint([
            'address' => ['area' => 'مرکز', 'city' => 'ساری'],
            'full_name' => 'نمونه',
        ]);

        self::assertSame($first, $second);
    }

    public function test_payload_change_and_secret_change_produce_different_fingerprints(): void
    {
        $first = new IdempotencyFingerprint(self::SECRET, 'v1');
        $otherSecret = new IdempotencyFingerprint('abcdef0123456789abcdef0123456789', 'v1');

        self::assertNotSame(
            $first->fingerprint(['full_name' => 'الف']),
            $first->fingerprint(['full_name' => 'ب']),
        );
        self::assertNotSame(
            $first->fingerprint(['full_name' => 'الف']),
            $otherSecret->fingerprint(['full_name' => 'الف']),
        );
    }

    public function test_list_order_is_preserved(): void
    {
        $fingerprinter = new IdempotencyFingerprint(self::SECRET, 'v1');

        self::assertNotSame(
            $fingerprinter->fingerprint(['items' => ['a', 'b']]),
            $fingerprinter->fingerprint(['items' => ['b', 'a']]),
        );
    }

    public function test_raw_idempotency_key_is_hashed_and_version_is_explicit(): void
    {
        $fingerprinter = new IdempotencyFingerprint(self::SECRET, 'canonical-v1');

        self::assertSame(hash('sha256', 'raw-key'), $fingerprinter->hashKey('raw-key'));
        self::assertSame('canonical-v1', $fingerprinter->version());
        self::assertNotSame('raw-key', $fingerprinter->hashKey('raw-key'));
    }

    public function test_short_secret_is_rejected(): void
    {
        $this->expectException(InvalidArgumentException::class);

        new IdempotencyFingerprint('short', 'v1');
    }
}
