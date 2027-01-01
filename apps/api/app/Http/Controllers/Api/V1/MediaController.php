<?php

declare(strict_types=1);

namespace App\Http\Controllers\Api\V1;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

final class MediaController
{
    public function upload(Request $request): JsonResponse
    {
        // Fail closed until the owner-approved MIME/size/dimension policy,
        // private-storage boundary and host/proxy request-body limits are verified.
        // No uploaded bytes are read, stored, transformed or exposed here.
        return response()->json([
            'success' => false,
            'message' => 'Private media upload is unavailable until the media policy and hosting controls are approved and verified.',
            'code' => 'SERVICE_UNAVAILABLE',
        ], 503)->header('Cache-Control', 'private, no-store');
    }
}
