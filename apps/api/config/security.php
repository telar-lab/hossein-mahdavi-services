<?php

return [
    // Intentionally unset by default. Login fails closed until the owner-approved
    // abuse threshold and decay window are supplied for the target environment.
    'admin_login_rate_limit_attempts' => env('ADMIN_LOGIN_RATE_LIMIT_ATTEMPTS'),
    'admin_login_rate_limit_window_seconds' => env('ADMIN_LOGIN_RATE_LIMIT_WINDOW_SECONDS'),

    // Production administrator sessions stay unavailable until deployment supplies
    // explicit session lifetime, exact CORS origins and Sanctum stateful domains.
    'admin_session_lifetime_explicit' => is_numeric(env('SESSION_LIFETIME')) && (int) env('SESSION_LIFETIME') > 0,
    'admin_cors_origins_explicit' => trim((string) env('CORS_ALLOWED_ORIGINS', '')) !== '',
    'admin_stateful_domains_explicit' => trim((string) env('SANCTUM_STATEFUL_DOMAINS', '')) !== '',
];
