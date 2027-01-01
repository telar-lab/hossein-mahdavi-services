<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Models\AuditEvent;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

final class AdminAuditTrailTest extends TestCase
{
    use RefreshDatabase;

    public function test_successful_admin_mutation_is_audited_without_storing_field_values(): void
    {
        $admin = User::query()->create([
            'name' => 'مدیر ممیزی', 'email' => 'audit-admin@example.test',
            'password' => Hash::make('test-password'), 'role' => 'admin', 'is_active' => true,
        ]);

        $this->actingAs($admin, 'sanctum')->postJson('/api/v1/admin/services', [
            'title' => 'عنوان خصوصی تست',
            'slug' => 'audit-safe',
            'description' => '<p>محتوا</p>',
        ])->assertCreated();

        $event = AuditEvent::query()->firstOrFail();
        self::assertSame('admin.mutation.success', $event->event_key);
        self::assertSame('services', $event->resource_type);
        self::assertContains('title', $event->metadata['field_names']);
        self::assertArrayNotHasKey('title', $event->metadata);
        self::assertStringNotContainsString('عنوان خصوصی تست', json_encode($event->metadata, JSON_THROW_ON_ERROR));
    }

    public function test_blocked_admin_mutation_is_audited_without_committing_domain_changes(): void
    {
        $admin = User::query()->create([
            'name' => 'مدیر ممیزی', 'email' => 'audit-blocked@example.test',
            'password' => Hash::make('test-password'), 'role' => 'admin', 'is_active' => true,
        ]);

        $this->actingAs($admin, 'sanctum')->patchJson('/api/v1/admin/settings', [
            'unexpected_private_field' => 'secret-value',
        ])->assertStatus(422);

        self::assertSame(0, \App\Models\Setting::query()->count());
        $event = AuditEvent::query()->firstOrFail();
        self::assertSame('blocked', $event->outcome);
        self::assertContains('unexpected_private_field', $event->metadata['field_names']);
        self::assertStringNotContainsString('secret-value', json_encode($event->metadata, JSON_THROW_ON_ERROR));
    }
}
