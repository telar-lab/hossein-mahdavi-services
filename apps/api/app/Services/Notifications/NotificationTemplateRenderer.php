<?php

declare(strict_types=1);

namespace App\Services\Notifications;

use App\Models\NotificationTemplate;
use InvalidArgumentException;

final class NotificationTemplateRenderer
{
    /**
     * Render only explicitly approved templates and explicitly declared variables.
     * The current Phase 1 payload contains a server-generated request reference only.
     *
     * @param array<string, mixed> $payload
     */
    public function render(NotificationTemplate $template, array $payload): string
    {
        if ($template->status !== 'approved') {
            throw new InvalidArgumentException('TEMPLATE_NOT_APPROVED');
        }

        $declared = array_fill_keys(array_map('strval', $template->variables ?? []), true);
        $values = [
            'reference' => $payload['request_reference'] ?? $payload['reference'] ?? null,
        ];

        $body = preg_replace_callback(
            '/\{([a-z][a-z0-9_]*)\}/',
            static function (array $matches) use ($declared, $values): string {
                $key = $matches[1];
                if (! isset($declared[$key]) || ! isset($values[$key]) || ! is_scalar($values[$key])) {
                    throw new InvalidArgumentException('TEMPLATE_VARIABLE_UNAVAILABLE');
                }
                return (string) $values[$key];
            },
            (string) $template->body,
        );

        if (! is_string($body) || trim($body) === '' || preg_match('/\{[a-z][a-z0-9_]*\}/', $body) === 1) {
            throw new InvalidArgumentException('TEMPLATE_RENDER_FAILED');
        }

        return trim($body);
    }
}
