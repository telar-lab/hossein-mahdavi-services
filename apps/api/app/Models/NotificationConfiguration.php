<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

final class NotificationConfiguration extends Model
{
    protected $fillable = [
        'global_enabled', 'provider_key', 'event_rules', 'connection_state', 'sender_line_masked',
        'balance', 'balance_checked_at', 'last_successful_test_at', 'environment',
    ];

    protected function casts(): array
    {
        return [
            'global_enabled' => 'boolean',
            'event_rules' => 'array',
            'balance' => 'decimal:2',
            'balance_checked_at' => 'datetime',
            'last_successful_test_at' => 'datetime',
        ];
    }
}
