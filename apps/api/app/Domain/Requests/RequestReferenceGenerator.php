<?php

declare(strict_types=1);

namespace App\Domain\Requests;

use RuntimeException;

final class RequestReferenceGenerator
{
    private const ALPHABET = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
    private const ENCODED_LENGTH = 22;
    private const RANDOM_BYTES = 16;

    /**
     * Generate a fixed-width Base58 representation of 128 cryptographically
     * random bits. Left padding uses Base58 zero digits ('1') and is part of
     * this application's fixed-width representation.
     */
    public function generate(): string
    {
        do {
            $bytes = random_bytes(self::RANDOM_BYTES);
        } while ($bytes === str_repeat("\0", self::RANDOM_BYTES));

        $digits = [0];

        foreach (unpack('C*', $bytes) as $byte) {
            $carry = $byte;

            for ($index = 0, $count = count($digits); $index < $count; $index++) {
                $value = ($digits[$index] * 256) + $carry;
                $digits[$index] = $value % 58;
                $carry = intdiv($value, 58);
            }

            while ($carry > 0) {
                $digits[] = $carry % 58;
                $carry = intdiv($carry, 58);
            }
        }

        $encoded = '';

        foreach (array_reverse($digits) as $digit) {
            $encoded .= self::ALPHABET[$digit];
        }

        if (strlen($encoded) > self::ENCODED_LENGTH) {
            throw new RuntimeException('128-bit reference exceeded the fixed Base58 width.');
        }

        return str_pad($encoded, self::ENCODED_LENGTH, '1', STR_PAD_LEFT);
    }
}
