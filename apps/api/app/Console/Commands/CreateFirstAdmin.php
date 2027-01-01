<?php

declare(strict_types=1);

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Database\QueryException;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;

final class CreateFirstAdmin extends Command
{
    protected $signature = 'admin:create-first';

    protected $description = 'Interactively create the first Phase 1 administrator.';

    private const MIN_PASSWORD_LENGTH = 14;

    private const LOCK_NAME = 'dama_gostar_first_admin_bootstrap';

    public function handle(): int
    {
        if (app()->environment('production')) {
            $this->error('First-admin bootstrap is forbidden in Production. Use the separately approved production provisioning procedure.');
            return self::FAILURE;
        }

        if (! config('security.admin_bootstrap_enabled')) {
            $this->error('First-admin bootstrap is disabled for this environment.');
            return self::FAILURE;
        }

        try {
            if (User::query()->where('role', 'admin')->exists()) {
                $this->error('An administrator already exists. This command never resets or replaces an account.');
                return self::FAILURE;
            }

            $name = trim((string) $this->ask('Administrator name'));
            $emailInput = trim((string) $this->ask('Email address (leave blank if using phone)'));
            $phoneInput = trim((string) $this->ask('Phone number (leave blank if using email)'));

            $email = $emailInput === '' ? null : mb_strtolower($emailInput);
            $phone = $phoneInput === '' ? null : $phoneInput;

            if (($email === null) === ($phone === null)) {
                $this->error('Provide exactly one login identifier: either an email address or a phone number.');
                return self::FAILURE;
            }

            $validator = Validator::make(
                ['name' => $name, 'email' => $email, 'phone' => $phone],
                [
                    'name' => ['required', 'string', 'min:2', 'max:120'],
                    'email' => ['nullable', 'email', 'max:255', 'unique:users,email'],
                    'phone' => ['nullable', 'string', 'min:7', 'max:16', 'regex:/^[+]?[0-9]{7,15}$/', 'unique:users,phone'],
                ],
            );

            if ($validator->fails()) {
                foreach ($validator->errors()->all() as $message) {
                    $this->error($message);
                }

                return self::FAILURE;
            }

            $password = $this->secret('Password (14+ characters; upper/lowercase, number and symbol)');
            $confirmation = $this->secret('Confirm password');

            if (! is_string($password) || ! is_string($confirmation) || $password === '' || $confirmation === '') {
                $this->error('A password and confirmation are required.');
                return self::FAILURE;
            }

            if (trim($password) === '' || mb_strlen($password) < self::MIN_PASSWORD_LENGTH) {
                $this->error('The bootstrap password must contain at least 14 characters.');
                return self::FAILURE;
            }

            if (preg_match('/[a-z]/', $password) !== 1
                || preg_match('/[A-Z]/', $password) !== 1
                || preg_match('/[0-9]/', $password) !== 1
                || preg_match('/[^A-Za-z0-9]/', $password) !== 1) {
                $this->error('The bootstrap password must include uppercase and lowercase letters, a number and a symbol.');
                return self::FAILURE;
            }

            if (! hash_equals($password, $confirmation)) {
                $this->error('The password confirmation does not match.');
                return self::FAILURE;
            }

            return $this->createFirstAdministrator([
                'name' => $name,
                'email' => $email,
                'phone' => $phone,
                'password' => Hash::make($password),
                'role' => 'admin',
                'is_active' => true,
            ]);
        } catch (QueryException) {
            // Do not echo SQL, connection details, identifiers or credentials.
            $this->error('The administrator could not be created. Verify database availability and identifier uniqueness.');
            return self::FAILURE;
        }
    }

    /**
     * Serialize first-admin creation on the production MySQL driver, then
     * re-check the precondition inside the transaction before inserting.
     *
     * @param array{name: string, email: string|null, phone: string|null, password: string, role: string, is_active: bool} $attributes
     */
    private function createFirstAdministrator(array $attributes): int
    {
        $usesMysqlLock = DB::connection()->getDriverName() === 'mysql';

        if ($usesMysqlLock) {
            $lock = DB::selectOne('SELECT GET_LOCK(?, 10) AS acquired', [self::LOCK_NAME]);

            if ((int) ($lock?->acquired ?? 0) !== 1) {
                $this->error('Could not acquire the administrator bootstrap lock. No account was created.');
                return self::FAILURE;
            }
        }

        try {
            return DB::transaction(function () use ($attributes): int {
                if (User::query()->where('role', 'admin')->exists()) {
                    $this->error('An administrator already exists. No account was created.');
                    return self::FAILURE;
                }

                if (($attributes['email'] !== null && User::query()->where('email', $attributes['email'])->exists())
                    || ($attributes['phone'] !== null && User::query()->where('phone', $attributes['phone'])->exists())) {
                    $this->error('The selected login identifier is already in use. No account was created.');
                    return self::FAILURE;
                }

                User::query()->create($attributes);

                $this->info('The first administrator account was created. Disable ADMIN_BOOTSTRAP_ENABLED immediately.');
                return self::SUCCESS;
            });
        } finally {
            if ($usesMysqlLock) {
                DB::selectOne('SELECT RELEASE_LOCK(?) AS released', [self::LOCK_NAME]);
            }
        }
    }
}
