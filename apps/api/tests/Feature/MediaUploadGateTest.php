<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

final class MediaUploadGateTest extends TestCase
{
    use RefreshDatabase;

    public function test_media_upload_fails_closed_before_policy_and_host_limits_are_verified(): void
    {
        $admin = User::query()->create([
            'name' => 'مدیر رسانه', 'email' => 'media-admin@example.test',
            'password' => Hash::make('test-password'), 'role' => 'admin', 'is_active' => true,
        ]);

        $response = $this->actingAs($admin, 'sanctum')->postJson('/api/v1/admin/media')
            ->assertStatus(503)
            ->assertJsonPath('code', 'SERVICE_UNAVAILABLE');
        $cacheControl = (string) $response->headers->get('Cache-Control');
        self::assertStringContainsString('private', $cacheControl);
        self::assertStringContainsString('no-store', $cacheControl);
    }
}
