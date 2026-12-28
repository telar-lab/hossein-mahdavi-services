<?php

declare(strict_types=1);

namespace App\Models;

use App\Enums\RequestStatus;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

final class RequestStatusHistory extends Model
{
    public $timestamps = false;

    protected $fillable = [
        'service_request_id', 'actor_type', 'actor_user_id', 'actor_label_snapshot',
        'old_status', 'new_status', 'note', 'created_at',
    ];

    protected function casts(): array
    {
        return ['old_status' => RequestStatus::class, 'new_status' => RequestStatus::class, 'created_at' => 'datetime'];
    }

    public function serviceRequest(): BelongsTo
    {
        return $this->belongsTo(ServiceRequest::class, 'service_request_id');
    }

    public function actor(): BelongsTo
    {
        return $this->belongsTo(User::class, 'actor_user_id');
    }
}
