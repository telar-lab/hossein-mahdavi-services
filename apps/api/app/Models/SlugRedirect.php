<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

final class SlugRedirect extends Model
{
    public $timestamps = false;

    protected $fillable = ['resource_type', 'old_slug', 'target_id', 'created_at'];
}
