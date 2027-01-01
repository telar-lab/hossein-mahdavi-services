<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

final class PortfolioProject extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'title', 'slug', 'summary', 'description', 'service_id', 'project_date',
        'featured_media_id', 'status', 'display_order', 'seo_title', 'seo_description', 'published_at',
    ];

    protected function casts(): array
    {
        return [
            'project_date' => 'date',
            'display_order' => 'integer',
            'published_at' => 'datetime',
        ];
    }

    public function service(): BelongsTo
    {
        return $this->belongsTo(Service::class);
    }
}
