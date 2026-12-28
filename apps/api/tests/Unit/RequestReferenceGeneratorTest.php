<?php

declare(strict_types=1);

namespace Tests\Unit;

use App\Domain\Requests\RequestReferenceGenerator;
use PHPUnit\Framework\TestCase;

final class RequestReferenceGeneratorTest extends TestCase
{
    public function test_reference_is_fixed_width_base58_and_non_sequential(): void
    {
        $generator = new RequestReferenceGenerator();
        $references = [];

        for ($index = 0; $index < 1000; $index++) {
            $reference = $generator->generate();

            self::assertSame(22, strlen($reference));
            self::assertMatchesRegularExpression('/^[1-9A-HJ-NP-Za-km-z]{22}$/', $reference);
            $references[$reference] = true;
        }

        self::assertCount(1000, $references);
    }
}
