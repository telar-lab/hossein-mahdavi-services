<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

final class NotificationTemplate extends Model
{
    protected $fillable = [
        'template_key', 'event_key', 'channel', 'locale', 'version',
        'body', 'variables', 'provider_template_id', 'status',
    ];

    protected function casts(): array
    {
        return ['version' => 'integer', 'variables' => 'array'];
    }
}
