<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

final class NotificationAttempt extends Model
{
    public $timestamps = false;

    protected $fillable = [
        'notification_id', 'attempt_number', 'provider_key', 'provider_message_id',
        'status', 'safe_result_code', 'submitted_at', 'completed_at', 'next_retry_at', 'created_at',
    ];

    protected function casts(): array
    {
        return [
            'attempt_number' => 'integer',
            'submitted_at' => 'datetime',
            'completed_at' => 'datetime',
            'next_retry_at' => 'datetime',
            'created_at' => 'datetime',
        ];
    }

    public function notification(): BelongsTo
    {
        return $this->belongsTo(NotificationOutbox::class, 'notification_id');
    }
}
