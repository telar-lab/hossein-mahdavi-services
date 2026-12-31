<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use LogicException;

final class ArticlePublicationReview extends Model
{
    protected $fillable = [
        'article_id', 'reviewer_user_id', 'review_type', 'reviewed_revision_hash',
        'reviewer_qualification', 'outcome', 'notes',
    ];

    protected static function booted(): void
    {
        static::updating(static function (): never {
            throw new LogicException('Article publication review events are append-only.');
        });
        static::deleting(static function (): never {
            throw new LogicException('Article publication review events are append-only.');
        });
    }

    public function article(): BelongsTo
    {
        return $this->belongsTo(Article::class);
    }

    public function reviewer(): BelongsTo
    {
        return $this->belongsTo(User::class, 'reviewer_user_id');
    }
}
