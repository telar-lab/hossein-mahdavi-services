<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

final class AdminBootstrapCommandTest extends TestCase
{
    use RefreshDatabase;

    public function test_first_admin_bootstrap_is_disabled_by_default(): void
    {
        config(['security.admin_bootstrap_enabled' => false]);

        $this->artisan('admin:create-first')
            ->expectsOutputToContain('disabled')
            ->assertExitCode(1);

        $this->assertDatabaseCount('users', 0);
    }

    public function test_first_admin_bootstrap_is_forbidden_in_production_even_when_enabled(): void
    {
        $this->app->detectEnvironment(fn (): string => 'production');
        config(['security.admin_bootstrap_enabled' => true]);

        $this->artisan('admin:create-first')
            ->expectsOutputToContain('forbidden in Production')
            ->assertExitCode(1);

        $this->assertDatabaseCount('users', 0);
    }

    public function test_command_creates_first_admin_with_a_hashed_password_and_does_not_echo_it(): void
    {
        config(['security.admin_bootstrap_enabled' => true]);
        $password = 'Strong-Admin-Password-42!';

        $this->artisan('admin:create-first')
            ->expectsQuestion('Administrator name', 'Test Administrator')
            ->expectsQuestion('Email address (leave blank if using phone)', 'admin@example.test')
            ->expectsQuestion('Phone number (leave blank if using email)', '')
            ->expectsQuestion('Password (14+ characters; upper/lowercase, number and symbol)', $password)
            ->expectsQuestion('Confirm password', $password)
            ->expectsOutputToContain('The first administrator account was created')
            ->assertExitCode(0);

        $user = User::query()->where('email', 'admin@example.test')->firstOrFail();

        self::assertSame('admin', $user->role);
        self::assertTrue($user->is_active);
        self::assertTrue(Hash::check($password, $user->password));
        self::assertSame(1, User::query()->where('role', 'admin')->count());
        self::assertStringNotContainsString($password, Artisan::output());
    }

    public function test_command_can_create_the_first_admin_with_a_phone_identifier(): void
    {
        config(['security.admin_bootstrap_enabled' => true]);
        $password = 'Strong-Admin-Password-42!';

        $this->artisan('admin:create-first')
            ->expectsQuestion('Administrator name', 'Test Administrator')
            ->expectsQuestion('Email address (leave blank if using phone)', '')
            ->expectsQuestion('Phone number (leave blank if using email)', '+989121234567')
            ->expectsQuestion('Password (14+ characters; upper/lowercase, number and symbol)', $password)
            ->expectsQuestion('Confirm password', $password)
            ->expectsOutputToContain('The first administrator account was created')
            ->assertExitCode(0);

        $user = User::query()->where('phone', '+989121234567')->firstOrFail();

        self::assertNull($user->email);
        self::assertSame('admin', $user->role);
        self::assertTrue(Hash::check($password, $user->password));
    }

    public function test_command_refuses_to_run_when_an_administrator_already_exists(): void
    {
        config(['security.admin_bootstrap_enabled' => true]);

        User::query()->create([
            'name' => 'Existing Administrator',
            'email' => 'existing@example.test',
            'password' => Hash::make('existing-password'),
            'role' => 'admin',
            'is_active' => true,
        ]);

        $this->artisan('admin:create-first')
            ->expectsOutputToContain('An administrator already exists')
            ->assertExitCode(1);

        self::assertSame(1, User::query()->where('role', 'admin')->count());
    }

    public function test_command_requires_exactly_one_login_identifier(): void
    {
        config(['security.admin_bootstrap_enabled' => true]);

        $this->artisan('admin:create-first')
            ->expectsQuestion('Administrator name', 'Test Administrator')
            ->expectsQuestion('Email address (leave blank if using phone)', 'admin@example.test')
            ->expectsQuestion('Phone number (leave blank if using email)', '+989121234567')
            ->expectsOutputToContain('Provide exactly one login identifier')
            ->assertExitCode(1);

        $this->assertDatabaseCount('users', 0);
    }

    public function test_command_rejects_an_identifier_already_used_by_another_user(): void
    {
        config(['security.admin_bootstrap_enabled' => true]);

        User::query()->create([
            'name' => 'Existing Non-admin Record',
            'email' => 'duplicate@example.test',
            'password' => Hash::make('existing-password'),
            'role' => 'staff',
            'is_active' => false,
        ]);

        $this->artisan('admin:create-first')
            ->expectsQuestion('Administrator name', 'Test Administrator')
            ->expectsQuestion('Email address (leave blank if using phone)', 'duplicate@example.test')
            ->expectsQuestion('Phone number (leave blank if using email)', '')
            ->expectsOutputToContain('already been taken')
            ->assertExitCode(1);

        self::assertSame(0, User::query()->where('role', 'admin')->count());
    }

    public function test_command_rejects_a_password_shorter_than_fourteen_characters(): void
    {
        config(['security.admin_bootstrap_enabled' => true]);

        $this->artisan('admin:create-first')
            ->expectsQuestion('Administrator name', 'Test Administrator')
            ->expectsQuestion('Email address (leave blank if using phone)', 'admin@example.test')
            ->expectsQuestion('Phone number (leave blank if using email)', '')
            ->expectsQuestion('Password (14+ characters; upper/lowercase, number and symbol)', 'short-pass')
            ->expectsQuestion('Confirm password', 'short-pass')
            ->expectsOutputToContain('at least 14 characters')
            ->assertExitCode(1);

        $this->assertDatabaseCount('users', 0);
    }

    public function test_command_rejects_a_mismatched_password_confirmation(): void
    {
        config(['security.admin_bootstrap_enabled' => true]);

        $this->artisan('admin:create-first')
            ->expectsQuestion('Administrator name', 'Test Administrator')
            ->expectsQuestion('Email address (leave blank if using phone)', 'admin@example.test')
            ->expectsQuestion('Phone number (leave blank if using email)', '')
            ->expectsQuestion('Password (14+ characters; upper/lowercase, number and symbol)', 'Strong-Admin-Password-42!')
            ->expectsQuestion('Confirm password', 'a-different-test-password')
            ->expectsOutputToContain('confirmation does not match')
            ->assertExitCode(1);

        $this->assertDatabaseCount('users', 0);
    }
    public function test_command_rejects_a_phone_identifier_that_is_not_a_valid_number(): void
    {
        config(['security.admin_bootstrap_enabled' => true]);

        $this->artisan('admin:create-first')
            ->expectsQuestion('Administrator name', 'Test Administrator')
            ->expectsQuestion('Email address (leave blank if using phone)', '')
            ->expectsQuestion('Phone number (leave blank if using email)', '++---')
            ->expectsOutputToContain('phone field format is invalid')
            ->assertExitCode(1);

        $this->assertDatabaseCount('users', 0);
    }

    public function test_command_rejects_a_password_without_required_character_classes(): void
    {
        config(['security.admin_bootstrap_enabled' => true]);

        $this->artisan('admin:create-first')
            ->expectsQuestion('Administrator name', 'Test Administrator')
            ->expectsQuestion('Email address (leave blank if using phone)', 'admin@example.test')
            ->expectsQuestion('Phone number (leave blank if using email)', '')
            ->expectsQuestion('Password (14+ characters; upper/lowercase, number and symbol)', 'lowercase-only-password-123')
            ->expectsQuestion('Confirm password', 'lowercase-only-password-123')
            ->expectsOutputToContain('uppercase and lowercase letters')
            ->assertExitCode(1);

        $this->assertDatabaseCount('users', 0);
    }

}
