<?php

declare(strict_types=1);

namespace App\Domain\Content;

use App\Models\SlugRedirect;

final class SlugRedirectManager
{
    public function assertSlugAvailable(string $resourceType, string $slug, int $targetId): void
    {
        $redirect = SlugRedirect::query()
            ->where('resource_type', $resourceType)
            ->where('old_slug', $slug)
            ->lockForUpdate()
            ->first();

        if ($redirect === null) return;

        if ((int) $redirect->target_id !== $targetId) {
            throw new SlugRedirectConflict('The slug is reserved by a redirect owned by another resource.');
        }

        $redirect->delete();
    }

    public function recordRename(string $resourceType, string $oldSlug, string $newSlug, int $targetId): void
    {
        if ($oldSlug === $newSlug) return;

        $this->assertSlugAvailable($resourceType, $newSlug, $targetId);

        $existing = SlugRedirect::query()
            ->where('resource_type', $resourceType)
            ->where('old_slug', $oldSlug)
            ->lockForUpdate()
            ->first();

        if ($existing !== null && (int) $existing->target_id !== $targetId) {
            throw new SlugRedirectConflict('The old slug is already assigned to another redirect target.');
        }

        SlugRedirect::query()->updateOrCreate(
            ['resource_type' => $resourceType, 'old_slug' => $oldSlug],
            ['target_id' => $targetId, 'created_at' => now()],
        );
    }
}
