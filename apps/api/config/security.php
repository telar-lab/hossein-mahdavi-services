<?php

return [
    // Intentionally unset by default. Login fails closed until the owner-approved
    // abuse threshold and decay window are supplied for the target environment.
    'admin_login_rate_limit_attempts' => env('ADMIN_LOGIN_RATE_LIMIT_ATTEMPTS'),
    'admin_login_rate_limit_window_seconds' => env('ADMIN_LOGIN_RATE_LIMIT_WINDOW_SECONDS'),

    // First-admin provisioning is an explicit, one-time operator action.
    // Keep disabled by default and turn it off immediately after bootstrap.
    'admin_bootstrap_enabled' => filter_var(env('ADMIN_BOOTSTRAP_ENABLED', false), FILTER_VALIDATE_BOOL),
];
