<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

final class ArticleTechnicalReview extends Model
{
    protected $fillable = [
        'article_id', 'reviewer_user_id', 'technical_reviewer_id', 'qualification_snapshot',
        'qualification_evidence_reference', 'qualification_policy_version_snapshot',
        'owner_approval_reference_snapshot', 'eligibility_approved_by_user_id', 'content_revision_hash', 'outcome', 'decision_notes',
        'decided_at', 'revoked_at',
    ];

    protected function casts(): array
    {
        return ['decided_at' => 'datetime', 'revoked_at' => 'datetime'];
    }

    public function reviewer(): BelongsTo
    {
        return $this->belongsTo(User::class, 'reviewer_user_id');
    }

    public function eligibility(): BelongsTo
    {
        return $this->belongsTo(ArticleTechnicalReviewer::class, 'technical_reviewer_id');
    }
}
