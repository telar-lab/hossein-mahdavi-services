<?php

declare(strict_types=1);

namespace App\Domain\Content;

final class ArticleContentRevision
{
    public const FIELDS = [
        'title', 'slug', 'summary', 'content', 'category_id',
        'featured_media_id', 'seo_title', 'seo_description',
    ];

    public static function hash(array $attributes): string
    {
        $canonical = [];
        foreach (self::FIELDS as $field) {
            $value = $attributes[$field] ?? null;
            $canonical[$field] = in_array($field, ['category_id', 'featured_media_id'], true)
                ? ($value === null ? null : (int) $value)
                : ($value === null ? null : (string) $value);
        }

        return hash('sha256', json_encode(
            $canonical,
            JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES,
        ));
    }
}
