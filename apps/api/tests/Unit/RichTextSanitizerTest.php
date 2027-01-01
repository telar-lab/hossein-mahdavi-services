<?php

declare(strict_types=1);

namespace Tests\Unit;

use App\Domain\Content\RichTextSanitizer;
use PHPUnit\Framework\TestCase;

final class RichTextSanitizerTest extends TestCase
{
    public function test_keeps_semantic_markup_and_safe_links(): void
    {
        $html = '<p><strong>متن</strong> <a href="https://example.com">پیوند</a></p>';
        $result = (new RichTextSanitizer())->sanitize($html);

        self::assertStringContainsString('<strong>متن</strong>', $result);
        self::assertStringContainsString('href="https://example.com"', $result);
        self::assertStringContainsString('rel="noopener noreferrer"', $result);
    }

    public function test_removes_script_tags_event_attributes_and_unsafe_link_schemes(): void
    {
        $html = '<p onclick="alert(1)">سلام</p><script>alert(2)</script><a href="javascript:alert(3)" onmouseover="x()">خطر</a>';
        $result = (new RichTextSanitizer())->sanitize($html);

        self::assertStringNotContainsString('onclick', $result);
        self::assertStringNotContainsString('script', $result);
        self::assertStringNotContainsString('javascript:', $result);
        self::assertStringNotContainsString('onmouseover', $result);
        self::assertStringContainsString('سلام', $result);
        self::assertStringContainsString('خطر', $result);
    }

    public function test_removes_embedded_media_and_unsafe_svg_content(): void
    {
        $result = (new RichTextSanitizer())->sanitize('<p>قبل</p><iframe src="https://evil.test"></iframe><svg><script>alert(1)</script></svg><p>بعد</p>');

        self::assertStringNotContainsString('iframe', $result);
        self::assertStringNotContainsString('svg', $result);
        self::assertStringNotContainsString('alert', $result);
        self::assertStringContainsString('قبل', $result);
        self::assertStringContainsString('بعد', $result);
    }
    public function test_rejects_backslash_based_external_url_normalization(): void
    {
        $html = '<p><a href="/\\\\attacker.example/path">relative-looking link</a></p>'
            .'<p><a href="https:\\\\attacker.example/path">scheme-looking link</a></p>';
        $result = (new RichTextSanitizer())->sanitize($html);

        self::assertStringNotContainsString('href=', $result);
        self::assertStringContainsString('relative-looking link', $result);
        self::assertStringContainsString('scheme-looking link', $result);
    }

}
