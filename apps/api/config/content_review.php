<?php

$parseIds = static fn (string $value): array => array_values(array_unique(array_filter(
    array_map('intval', explode(',', $value)),
    static fn (int $id): bool => $id > 0,
)));

return [
    // Backend public CMS API remains disabled until the separate owner-approved release gate.
    'public_articles_enabled' => filter_var((string) env('PUBLIC_ARTICLES_ENABLED', 'false'), FILTER_VALIDATE_BOOL),
    // Empty by default. Populate only after owner approval of reviewer qualification and authority.
    'technical_reviewer_user_ids' => $parseIds((string) env('ARTICLE_TECHNICAL_REVIEWER_USER_IDS', '')),
    // Editorial authority is separate and also empty by default.
    'editorial_approver_user_ids' => $parseIds((string) env('ARTICLE_EDITORIAL_APPROVER_USER_IDS', '')),
];
