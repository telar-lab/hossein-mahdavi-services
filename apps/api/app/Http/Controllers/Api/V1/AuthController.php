<?php

declare(strict_types=1);

namespace App\Http\Controllers\Api\V1;

use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\RateLimiter;
use Symfony\Component\HttpFoundation\Response;

final class AuthController
{
    public function csrfCookie(): Response
    {
        return response()->noContent();
    }

    public function login(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'identifier' => ['required', 'string'],
            'password' => ['required', 'string'],
        ]);

        $attempts = filter_var(config('security.admin_login_rate_limit_attempts'), FILTER_VALIDATE_INT);
        $window = filter_var(config('security.admin_login_rate_limit_window_seconds'), FILTER_VALIDATE_INT);

        if ($attempts === false || $attempts < 1 || $window === false || $window < 1) {
            return $this->error('Administrator sign-in is not configured for this environment.', 'SERVICE_UNAVAILABLE', 503);
        }

        $identifier = trim($validated['identifier']);
        $rateKey = 'admin-login:'.hash('sha256', mb_strtolower($identifier)).':'.hash('sha256', (string) $request->ip());

        if (RateLimiter::tooManyAttempts($rateKey, $attempts)) {
            return $this->error('Too many sign-in attempts. Try again later.', 'RATE_LIMITED', 429)
                ->header('Retry-After', (string) RateLimiter::availableIn($rateKey));
        }

        RateLimiter::hit($rateKey, $window);
        $user = User::query()
            ->where('email', $identifier)
            ->orWhere('phone', $identifier)
            ->first();

        if ($user === null || ! $user->is_active || $user->role !== 'admin' || ! Hash::check($validated['password'], $user->password)) {
            return $this->error('The supplied credentials are invalid.', 'UNAUTHENTICATED', 401);
        }

        RateLimiter::clear($rateKey);
        Auth::guard('web')->login($user);
        $request->session()->regenerate();

        return response()->json([
            'success' => true,
            'data' => $this->identity($user),
        ])->header('Cache-Control', 'private, no-store');
    }

    public function me(Request $request): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data' => $this->identity($request->user()),
        ])->header('Cache-Control', 'private, no-store');
    }

    public function logout(Request $request): Response
    {
        Auth::guard('web')->logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->noContent()->header('Cache-Control', 'private, no-store');
    }

    private function identity(User $user): array
    {
        return [
            'id' => (string) $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'role' => 'admin',
        ];
    }

    private function error(string $message, string $code, int $status): JsonResponse
    {
        return response()->json([
            'success' => false,
            'message' => $message,
            'code' => $code,
        ], $status)->header('Cache-Control', 'private, no-store');
    }
}
