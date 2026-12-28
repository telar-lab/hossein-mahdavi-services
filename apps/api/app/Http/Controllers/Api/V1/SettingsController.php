<?php

declare(strict_types=1);

namespace App\Http\Controllers\Api\V1;

use App\Models\Setting;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

final class SettingsController
{
    private const DEFAULTS = [
        'business_name' => 'Dama Gostar',
        'short_description' => null,
        'primary_phone' => null,
        'additional_phones' => [],
        'whatsapp_enabled' => false,
        'whatsapp_phone' => null,
        'business_email' => null,
        'address' => null,
        'address_city' => null,
        'address_postal_code' => null,
        'address_is_public' => false,
        'service_areas' => [],
        'opening_hours' => [],
        'social_links' => [],
        'site_title' => null,
        'default_meta_description' => null,
        'logo_media_id' => null,
        'default_og_media_id' => null,
    ];

    private const PUBLIC_KEYS = [
        'business_name', 'short_description', 'primary_phone', 'whatsapp_enabled',
        'whatsapp_phone', 'business_email', 'address', 'address_city', 'address_postal_code', 'service_areas',
        'opening_hours', 'social_links', 'site_title', 'default_meta_description',
    ];

    public function adminShow(): JsonResponse
    {
        $values = $this->values();

        return $this->privateJson(['success' => true, 'data' => [
            ...$values,
            'opening_hours_timezone' => 'Asia/Tehran',
            'logo_media' => null,
            'default_og_media' => null,
        ]]);
    }

    public function update(Request $request): JsonResponse
    {
        $input = $request->json()->all();
        $allowed = array_keys(self::DEFAULTS);
        if ($input === [] || array_diff(array_keys($input), $allowed) !== []) {
            return $this->error('Settings update must contain only supported fields.', 'VALIDATION_ERROR', 422);
        }

        $validated = Validator::make($input, [
            'business_name' => ['sometimes', 'required', 'string', 'min:1', 'max:255'],
            'short_description' => ['sometimes', 'nullable', 'string'],
            'primary_phone' => ['sometimes', 'nullable', 'string', 'max:255'],
            'additional_phones' => ['sometimes', 'array'],
            'additional_phones.*' => ['string', 'min:1', 'max:255'],
            'whatsapp_enabled' => ['sometimes', 'boolean'],
            'whatsapp_phone' => ['sometimes', 'nullable', 'string', 'max:255'],
            'business_email' => ['sometimes', 'nullable', 'email', 'max:255'],
            'address' => ['sometimes', 'nullable', 'string'],
            'address_city' => ['sometimes', 'nullable', 'string', 'max:255'],
            'address_postal_code' => ['sometimes', 'nullable', 'string', 'max:64'],
            'address_is_public' => ['sometimes', 'boolean'],
            'service_areas' => ['sometimes', 'array'],
            'service_areas.*' => ['string', 'min:1', 'max:255'],
            'opening_hours' => ['sometimes', 'array'],
            'opening_hours.*.day' => ['required', 'distinct', 'in:saturday,sunday,monday,tuesday,wednesday,thursday,friday'],
            'opening_hours.*.is_closed' => ['required', 'boolean'],
            'opening_hours.*.opens_at' => ['nullable', 'regex:/^([01][0-9]|2[0-3]):[0-5][0-9]$/'],
            'opening_hours.*.closes_at' => ['nullable', 'regex:/^([01][0-9]|2[0-3]):[0-5][0-9]$/'],
            'social_links' => ['sometimes', 'array'],
            'social_links.*.platform' => ['required', 'string', 'min:1', 'max:48'],
            'social_links.*.url' => ['required', 'url', 'max:2048'],
            'site_title' => ['sometimes', 'nullable', 'string', 'max:255'],
            'default_meta_description' => ['sometimes', 'nullable', 'string'],
            'logo_media_id' => ['sometimes', 'nullable', 'integer'],
            'default_og_media_id' => ['sometimes', 'nullable', 'integer'],
        ])->validate();

        if (isset($validated['logo_media_id']) || isset($validated['default_og_media_id'])) {
            return $this->error('Media references are unavailable until the shared media pipeline is implemented and approved.', 'SERVICE_UNAVAILABLE', 503);
        }

        $merged = [...$this->values(), ...$validated];

        if (($merged['whatsapp_enabled'] ?? false) && trim((string) ($merged['whatsapp_phone'] ?? '')) === '') {
            return $this->error('WhatsApp cannot be enabled without a verified phone number.', 'VALIDATION_ERROR', 422);
        }

        if (($merged['address_is_public'] ?? false) && trim((string) ($merged['address'] ?? '')) === '') {
            return $this->error('An address must be supplied before public visibility is enabled.', 'VALIDATION_ERROR', 422);
        }

        foreach (($merged['opening_hours'] ?? []) as $hours) {
            if (($hours['is_closed'] ?? false) === false) {
                if (empty($hours['opens_at']) || empty($hours['closes_at']) || $hours['opens_at'] >= $hours['closes_at']) {
                    return $this->error('Open days require valid opening and closing times in ascending order.', 'VALIDATION_ERROR', 422);
                }
            }
        }

        DB::transaction(function () use ($validated, $merged, $request): void {
            foreach ($validated as $key => $value) {
                $public = $this->isPublic($key, $value, $merged);
                Setting::query()->updateOrCreate(
                    ['setting_key' => $key],
                    [
                        'value_type' => $this->typeOf($value),
                        'value' => $value,
                        'is_public' => $public,
                        'updated_by' => $request->user()->id,
                    ],
                );
            }

            if (array_key_exists('address_is_public', $validated)) {
                Setting::query()->whereIn('setting_key', ['address', 'address_city', 'address_postal_code'])
                    ->update(['is_public' => (bool) $merged['address_is_public']]);
            }

            if (array_key_exists('whatsapp_enabled', $validated)) {
                Setting::query()->where('setting_key', 'whatsapp_phone')
                    ->update(['is_public' => (bool) $merged['whatsapp_enabled']]);
            }
        });

        return $this->adminShow();
    }

    public function publicShow(): JsonResponse
    {
        $rows = Setting::query()->where('is_public', true)->whereIn('setting_key', self::PUBLIC_KEYS)->get()->keyBy('setting_key');
        $get = fn (string $key, mixed $fallback = null): mixed => $rows->has($key) ? $rows->get($key)->value : $fallback;

        $phone = $get('primary_phone');
        $email = $get('business_email');
        $whatsappEnabled = (bool) $get('whatsapp_enabled', false);
        $whatsappPhone = (string) $get('whatsapp_phone', '');
        $whatsappUrl = null;

        if ($whatsappEnabled && preg_match('/^\+[1-9][0-9]{7,14}$/', $whatsappPhone) === 1) {
            $whatsappUrl = 'https://wa.me/'.ltrim($whatsappPhone, '+');
        }

        $address = null;
        if ($get('address') !== null) {
            $parts = array_filter([
                $get('address'),
                $get('address_city'),
                $get('address_postal_code'),
            ], fn (mixed $value): bool => is_string($value) && trim($value) !== '');
            $address = $parts === [] ? null : implode('، ', $parts);
        }

        return response()->json(['success' => true, 'data' => [
            'business_name' => (string) $get('business_name', self::DEFAULTS['business_name']),
            'short_description' => $get('short_description'),
            'phone' => $phone,
            'whatsapp_url' => $whatsappUrl,
            'email' => $email,
            'address' => $address,
            'service_areas' => $get('service_areas', []),
            'opening_hours' => $get('opening_hours', []),
            'opening_hours_timezone' => 'Asia/Tehran',
            'social_links' => $get('social_links', []),
            'site_title' => $get('site_title'),
            'default_meta_description' => $get('default_meta_description'),
            'logo' => null,
            'default_og_image' => null,
        ]])->header('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');
    }

    private function values(): array
    {
        $values = self::DEFAULTS;
        foreach (Setting::query()->get() as $setting) {
            if (array_key_exists($setting->setting_key, $values)) {
                $values[$setting->setting_key] = $setting->value;
            }
        }
        return $values;
    }

    private function isPublic(string $key, mixed $value, array $merged): bool
    {
        if (! in_array($key, self::PUBLIC_KEYS, true)) return false;
        if (in_array($key, ['address', 'address_city', 'address_postal_code'], true)) return (bool) ($merged['address_is_public'] ?? false);
        if ($key === 'address_is_public') return false;
        if ($key === 'whatsapp_phone') return (bool) ($merged['whatsapp_enabled'] ?? false);
        if ($key === 'whatsapp_enabled') return (bool) $value && trim((string) ($merged['whatsapp_phone'] ?? '')) !== '';
        if (is_array($value)) return true;
        return $value !== null && $value !== '';
    }

    private function typeOf(mixed $value): string
    {
        return match (true) {
            is_bool($value) => 'boolean',
            is_array($value) => 'array',
            is_int($value) => 'integer',
            is_float($value) => 'number',
            $value === null => 'null',
            default => 'string',
        };
    }

    private function privateJson(array $payload, int $status = 200): JsonResponse
    {
        return response()->json($payload, $status)->header('Cache-Control', 'private, no-store');
    }

    private function error(string $message, string $code, int $status): JsonResponse
    {
        return $this->privateJson(['success' => false, 'message' => $message, 'code' => $code], $status);
    }
}
