<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

final class NotificationOutbox extends Model
{
    protected $table = 'notification_outbox';

    protected $fillable = [
        'event_key', 'aggregate_type', 'aggregate_id', 'notification_key_hash',
        'recipient_type', 'recipient_reference_encrypted', 'template_key', 'template_version',
        'payload_encrypted', 'status', 'available_at', 'lease_expires_at',
    ];

    protected function casts(): array
    {
        return ['template_version' => 'integer', 'available_at' => 'datetime', 'lease_expires_at' => 'datetime'];
    }
}
