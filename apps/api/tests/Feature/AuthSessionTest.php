<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

final class AuthSessionTest extends TestCase
{
    use RefreshDatabase;

    public function test_csrf_bootstrap_returns_no_content(): void
    {
        $this->get('/api/v1/auth/csrf-cookie')->assertNoContent();
    }

    public function test_login_fails_closed_when_rate_limit_policy_is_not_configured(): void
    {
        config([
            'security.admin_login_rate_limit_attempts' => null,
            'security.admin_login_rate_limit_window_seconds' => null,
        ]);

        $this->postJson('/api/v1/auth/admin/login', [
            'identifier' => 'admin@example.test',
            'password' => 'incorrect',
        ])->assertStatus(503)->assertJsonPath('code', 'SERVICE_UNAVAILABLE');
    }

    public function test_invalid_login_uses_generic_response_and_rate_limit(): void
    {
        config([
            'security.admin_login_rate_limit_attempts' => 1,
            'security.admin_login_rate_limit_window_seconds' => 60,
        ]);

        $first = $this->postJson('/api/v1/auth/admin/login', [
            'identifier' => 'unknown@example.test',
            'password' => 'incorrect',
        ]);
        $first->assertUnauthorized()->assertJsonPath('message', 'The supplied credentials are invalid.');

        $this->postJson('/api/v1/auth/admin/login', [
            'identifier' => 'unknown@example.test',
            'password' => 'incorrect',
        ])->assertStatus(429)->assertJsonPath('code', 'RATE_LIMITED');
    }

    public function test_successful_login_rotates_session_and_returns_minimal_identity(): void
    {
        config([
            'security.admin_login_rate_limit_attempts' => 5,
            'security.admin_login_rate_limit_window_seconds' => 60,
        ]);
        User::query()->create([
            'name' => 'مدیر آزمایشی',
            'email' => 'admin@example.test',
            'password' => Hash::make('a-strong-test-password'),
            'role' => 'admin',
            'is_active' => true,
        ]);

        $this->postJson('/api/v1/auth/admin/login', [
            'identifier' => 'admin@example.test',
            'password' => 'a-strong-test-password',
        ])->assertOk()
            ->assertJsonPath('data.role', 'admin')
            ->assertJsonPath('data.email', 'admin@example.test')
            ->assertJsonMissingPath('data.password');

        $identity = $this->getJson('/api/v1/auth/me')->assertOk()->assertJsonPath('data.role', 'admin');
        $cacheControl = (string) $identity->headers->get('Cache-Control');
        self::assertStringContainsString('private', $cacheControl);
        self::assertStringContainsString('no-store', $cacheControl);
    }

    public function test_disabled_administrator_cannot_sign_in(): void
    {
        config([
            'security.admin_login_rate_limit_attempts' => 5,
            'security.admin_login_rate_limit_window_seconds' => 60,
        ]);
        User::query()->create([
            'name' => 'مدیر غیرفعال',
            'email' => 'disabled@example.test',
            'password' => Hash::make('a-strong-test-password'),
            'role' => 'admin',
            'is_active' => false,
        ]);

        $this->postJson('/api/v1/auth/admin/login', [
            'identifier' => 'disabled@example.test',
            'password' => 'a-strong-test-password',
        ])->assertUnauthorized()->assertJsonPath('message', 'The supplied credentials are invalid.');
    }

    public function test_production_admin_auth_fails_closed_when_session_security_is_not_explicitly_configured(): void
    {
        $this->app->detectEnvironment(fn (): string => 'production');
        config([
            'security.admin_session_lifetime_explicit' => false,
            'security.admin_cors_origins_explicit' => false,
            'security.admin_stateful_domains_explicit' => false,
        ]);

        $this->get('/api/v1/auth/csrf-cookie')
            ->assertStatus(503)
            ->assertJsonPath('code', 'SECURITY_CONFIGURATION_REQUIRED');
    }

    public function test_production_admin_auth_accepts_explicit_secure_session_and_exact_origins(): void
    {
        $this->app->detectEnvironment(fn (): string => 'production');
        $this->configureProductionAdminSession();

        $this->get('/api/v1/auth/csrf-cookie')->assertNoContent();
    }

    public function test_production_admin_auth_rejects_wildcard_cors_origins(): void
    {
        $this->app->detectEnvironment(fn (): string => 'production');
        $this->configureProductionAdminSession();
        config(['cors.allowed_origins' => ['*']]);

        $this->get('/api/v1/auth/csrf-cookie')
            ->assertStatus(503)
            ->assertJsonPath('code', 'SECURITY_CONFIGURATION_REQUIRED');
    }

    public function test_production_admin_auth_rejects_insecure_session_cookie(): void
    {
        $this->app->detectEnvironment(fn (): string => 'production');
        $this->configureProductionAdminSession();
        config(['session.secure' => false]);

        $this->get('/api/v1/auth/csrf-cookie')
            ->assertStatus(503)
            ->assertJsonPath('code', 'SECURITY_CONFIGURATION_REQUIRED');
    }

    private function configureProductionAdminSession(): void
    {
        config([
            'app.debug' => false,
            'app.url' => 'https://api.example.test',
            'session.driver' => 'database',
            'session.encrypt' => true,
            'session.secure' => true,
            'session.same_site' => 'lax',
            'session.lifetime' => 60,
            'security.admin_session_lifetime_explicit' => true,
            'security.admin_cors_origins_explicit' => true,
            'security.admin_stateful_domains_explicit' => true,
            'cors.allowed_origins' => ['https://admin.example.test'],
            'sanctum.stateful' => ['admin.example.test'],
        ]);
    }


    public function test_production_admin_auth_rejects_path_bearing_cors_origins(): void
    {
        $this->app->detectEnvironment(fn (): string => 'production');
        $this->configureProductionAdminSession();
        config(['cors.allowed_origins' => ['https://admin.example.test/review']]);

        $this->get('/api/v1/auth/csrf-cookie')
            ->assertStatus(503)
            ->assertJsonPath('code', 'SECURITY_CONFIGURATION_REQUIRED');
    }

    public function test_production_admin_auth_rejects_localhost_stateful_domains(): void
    {
        $this->app->detectEnvironment(fn (): string => 'production');
        $this->configureProductionAdminSession();
        config(['sanctum.stateful' => ['localhost']]);

        $this->get('/api/v1/auth/csrf-cookie')
            ->assertStatus(503)
            ->assertJsonPath('code', 'SECURITY_CONFIGURATION_REQUIRED');
    }

}
