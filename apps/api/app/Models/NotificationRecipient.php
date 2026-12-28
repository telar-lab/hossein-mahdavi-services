<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

final class NotificationRecipient extends Model
{
    protected $fillable = [
        'label', 'phone_encrypted', 'phone_hash', 'masked_phone',
        'verified', 'verified_at', 'enabled', 'event_keys',
    ];

    protected function casts(): array
    {
        return [
            'verified' => 'boolean',
            'verified_at' => 'datetime',
            'enabled' => 'boolean',
            'event_keys' => 'array',
        ];
    }
}
