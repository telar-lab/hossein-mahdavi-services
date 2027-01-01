<?php

declare(strict_types=1);

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

final class EnsureProductionAdminSessionConfigured
{
    public function handle(Request $request, Closure $next): Response
    {
        if (! app()->environment('production') || $this->isConfigured()) {
            return $next($request);
        }

        return response()->json([
            'success' => false,
            'message' => 'Administrator session security is not configured for this environment.',
            'code' => 'SECURITY_CONFIGURATION_REQUIRED',
        ], 503)->header('Cache-Control', 'private, no-store');
    }

    private function isConfigured(): bool
    {
        if (! is_string(config('app.key')) || trim(config('app.key')) === '' || config('app.debug') !== false) {
            return false;
        }

        $appUrl = parse_url((string) config('app.url'));
        if (! is_array($appUrl) || ($appUrl['scheme'] ?? null) !== 'https' || empty($appUrl['host'])
            || isset($appUrl['user']) || isset($appUrl['pass']) || isset($appUrl['query']) || isset($appUrl['fragment'])
            || ! in_array($appUrl['path'] ?? '', ['', '/'], true)) {
            return false;
        }

        if (config('session.driver') !== 'database'
            || config('session.encrypt') !== true
            || filter_var(config('session.secure'), FILTER_VALIDATE_BOOL) !== true
            || ! in_array(strtolower((string) config('session.same_site')), ['lax', 'strict', 'none'], true)
            || ! config('security.admin_session_lifetime_explicit')
            || (int) config('session.lifetime') < 1) {
            return false;
        }

        if (! config('security.admin_cors_origins_explicit')
            || ! $this->hasExactHttpsOrigins(config('cors.allowed_origins', []))) {
            return false;
        }

        return config('security.admin_stateful_domains_explicit')
            && $this->hasProductionStatefulDomains(config('sanctum.stateful', []));
    }

    private function hasExactHttpsOrigins(mixed $origins): bool
    {
        if (! is_array($origins) || $origins === []) {
            return false;
        }

        foreach ($origins as $origin) {
            if (! is_string($origin) || trim($origin) !== $origin || str_contains($origin, '*')) {
                return false;
            }

            $parts = parse_url($origin);
            if (! is_array($parts) || ($parts['scheme'] ?? null) !== 'https' || empty($parts['host'])
                || isset($parts['user']) || isset($parts['pass']) || isset($parts['query']) || isset($parts['fragment'])
                || ! in_array($parts['path'] ?? '', ['', '/'], true)
                || (isset($parts['port']) && ($parts['port'] < 1 || $parts['port'] > 65535))) {
                return false;
            }
        }

        return true;
    }

    private function hasProductionStatefulDomains(mixed $domains): bool
    {
        if (! is_array($domains) || $domains === []) {
            return false;
        }

        foreach ($domains as $domain) {
            if (! is_string($domain) || trim($domain) !== $domain || $domain === '' || str_contains($domain, '*')) {
                return false;
            }

            $parts = parse_url('https://'.$domain);
            if (! is_array($parts)) {
                return false;
            }

            $host = strtolower((string) ($parts['host'] ?? ''));
            if ($host === ''
                || in_array($host, ['localhost', '127.0.0.1', '::1'], true)
                || isset($parts['user']) || isset($parts['pass']) || isset($parts['query']) || isset($parts['fragment'])
                || ! in_array($parts['path'] ?? '', ['', '/'], true)
                || (isset($parts['port']) && ($parts['port'] < 1 || $parts['port'] > 65535))
                || (filter_var($host, FILTER_VALIDATE_IP) === false
                    && filter_var($host, FILTER_VALIDATE_DOMAIN, FILTER_FLAG_HOSTNAME) === false)) {
                return false;
            }
        }

        return true;
    }
}
