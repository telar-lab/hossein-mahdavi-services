<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

final class ArticlePublicationReview extends Model
{
    protected $fillable = [
        'article_id', 'reviewer_user_id', 'review_type', 'reviewed_revision_hash',
        'reviewer_qualification', 'outcome', 'notes',
    ];

    public function article(): BelongsTo
    {
        return $this->belongsTo(Article::class);
    }

    public function reviewer(): BelongsTo
    {
        return $this->belongsTo(User::class, 'reviewer_user_id');
    }
}
