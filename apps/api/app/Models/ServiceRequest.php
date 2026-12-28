<?php

declare(strict_types=1);

namespace App\Models;

use App\Enums\RequestStatus;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

final class ServiceRequest extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'request_reference', 'full_name', 'normalized_phone', 'service_id', 'service_title_snapshot',
        'city', 'area', 'address', 'description', 'preferred_contact_time',
        'idempotency_key_hash', 'idempotency_payload_fingerprint', 'idempotency_fingerprint_version', 'status',
    ];

    protected function casts(): array
    {
        return ['status' => RequestStatus::class];
    }

    public function service(): BelongsTo
    {
        return $this->belongsTo(Service::class);
    }

    public function history(): HasMany
    {
        return $this->hasMany(RequestStatusHistory::class, 'service_request_id');
    }
}
