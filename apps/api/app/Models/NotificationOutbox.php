<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

final class NotificationOutbox extends Model
{
    protected $table = 'notification_outbox';

    protected $fillable = [
        'event_key', 'aggregate_type', 'aggregate_id', 'notification_key_hash',
        'recipient_type', 'recipient_ref_encrypted', 'template_version_id',
        'payload_snapshot_encrypted', 'status', 'available_at', 'lease_expires_at',
    ];

    protected function casts(): array
    {
        return ['template_version_id' => 'integer', 'available_at' => 'datetime', 'lease_expires_at' => 'datetime'];
    }

    public function attempts(): HasMany
    {
        return $this->hasMany(NotificationAttempt::class, 'notification_id');
    }

    public function latestAttempt(): HasOne
    {
        return $this->hasOne(NotificationAttempt::class, 'notification_id')->latestOfMany('attempt_number');
    }
}
