<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

final class SettingsTest extends TestCase
{
    use RefreshDatabase;

    public function test_public_settings_start_with_safe_non_claiming_defaults(): void
    {
        $response = $this->getJson('/api/v1/settings/public')->assertOk()
            ->assertJsonPath('data.business_name', 'Dama Gostar')
            ->assertJsonPath('data.phone', null)
            ->assertJsonPath('data.email', null)
            ->assertJsonPath('data.address', null)
            ->assertJsonPath('data.whatsapp_url', null)
            ->assertJsonPath('data.opening_hours_timezone', 'Asia/Tehran');

        $cacheControl = (string) $response->headers->get('Cache-Control');
        self::assertStringContainsString('public', $cacheControl);
        self::assertStringContainsString('max-age=60', $cacheControl);
        self::assertStringContainsString('stale-while-revalidate=300', $cacheControl);
    }

    public function test_admin_settings_are_private_and_have_complete_typed_shape(): void
    {
        $response = $this->actingAs($this->admin(), 'sanctum')->getJson('/api/v1/admin/settings')->assertOk()
            ->assertJsonPath('data.business_name', 'Dama Gostar')
            ->assertJsonPath('data.whatsapp_enabled', false)
            ->assertJsonPath('data.address_is_public', false)
            ->assertJsonPath('data.opening_hours_timezone', 'Asia/Tehran');

        self::assertStringContainsString('private', (string) $response->headers->get('Cache-Control'));
        self::assertStringContainsString('no-store', (string) $response->headers->get('Cache-Control'));
    }

    public function test_admin_update_exposes_only_intentionally_populated_public_contacts(): void
    {
        $admin = $this->admin();
        $this->actingAs($admin, 'sanctum')->patchJson('/api/v1/admin/settings', [
            'business_name' => 'Dama Gostar',
            'primary_phone' => '+982233344455',
            'business_email' => 'info@example.test',
            'address' => 'نشانی دفتر',
            'address_city' => 'ساری',
            'address_is_public' => false,
            'service_areas' => ['ساری', 'نکا'],
        ])->assertOk();

        $this->getJson('/api/v1/settings/public')->assertOk()
            ->assertJsonPath('data.phone', '+982233344455')
            ->assertJsonPath('data.email', 'info@example.test')
            ->assertJsonPath('data.address', null)
            ->assertJsonPath('data.service_areas.0', 'ساری');
    }

    public function test_address_and_whatsapp_cannot_be_published_without_required_values(): void
    {
        $admin = $this->admin();

        $this->actingAs($admin, 'sanctum')->patchJson('/api/v1/admin/settings', [
            'address_is_public' => true,
        ])->assertStatus(422);

        $this->actingAs($admin, 'sanctum')->patchJson('/api/v1/admin/settings', [
            'whatsapp_enabled' => true,
        ])->assertStatus(422);
    }

    public function test_whatsapp_link_requires_explicit_enablement_and_e164_number(): void
    {
        $admin = $this->admin();
        $this->actingAs($admin, 'sanctum')->patchJson('/api/v1/admin/settings', [
            'whatsapp_enabled' => true,
            'whatsapp_phone' => '+989121234567',
        ])->assertOk();

        $this->getJson('/api/v1/settings/public')->assertOk()
            ->assertJsonPath('data.whatsapp_url', 'https://wa.me/989121234567');
    }

    public function test_media_settings_fail_closed_until_shared_media_is_available(): void
    {
        $this->actingAs($this->admin(), 'sanctum')->patchJson('/api/v1/admin/settings', [
            'logo_media_id' => '12',
        ])->assertStatus(503)->assertJsonPath('code', 'SERVICE_UNAVAILABLE');
    }

    public function test_disabling_public_address_and_whatsapp_revokes_previous_visibility(): void
    {
        $admin = $this->admin();

        $this->actingAs($admin, 'sanctum')->patchJson('/api/v1/admin/settings', [
            'address' => 'نشانی دفتر',
            'address_city' => 'ساری',
            'address_is_public' => true,
            'whatsapp_enabled' => true,
            'whatsapp_phone' => '+989121234567',
        ])->assertOk();

        $this->getJson('/api/v1/settings/public')->assertOk()
            ->assertJsonPath('data.address', 'نشانی دفتر، ساری')
            ->assertJsonPath('data.whatsapp_url', 'https://wa.me/989121234567');

        $this->actingAs($admin, 'sanctum')->patchJson('/api/v1/admin/settings', [
            'address_is_public' => false,
            'whatsapp_enabled' => false,
        ])->assertOk();

        $this->getJson('/api/v1/settings/public')->assertOk()
            ->assertJsonPath('data.address', null)
            ->assertJsonPath('data.whatsapp_url', null);
    }

    private function admin(): User
    {
        return User::query()->create([
            'name' => 'مدیر', 'email' => 'settings-admin@example.test', 'password' => Hash::make('test-password'),
            'role' => 'admin', 'is_active' => true,
        ]);
    }
}
