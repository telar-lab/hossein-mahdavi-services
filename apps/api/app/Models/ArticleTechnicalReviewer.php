<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

final class ArticleTechnicalReviewer extends Model
{
    protected $fillable = ['user_id', 'qualification_name', 'evidence_reference', 'qualification_policy_version', 'owner_approval_reference', 'approved_by_user_id', 'approved_at', 'is_active'];

    protected function casts(): array
    {
        return ['approved_at' => 'datetime', 'is_active' => 'boolean'];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function approver(): BelongsTo
    {
        return $this->belongsTo(User::class, 'approved_by_user_id');
    }
}
