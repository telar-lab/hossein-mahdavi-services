<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

final class Article extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'title', 'slug', 'summary', 'content', 'category_id', 'featured_media_id',
        'status', 'seo_title', 'seo_description', 'published_at',
    ];

    protected function casts(): array
    {
        return ['published_at' => 'datetime', 'editorial_approved_at' => 'datetime'];
    }

    public function technicalReviews(): HasMany
    {
        return $this->hasMany(ArticleTechnicalReview::class);
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(ArticleCategory::class, 'category_id');
    }
}
