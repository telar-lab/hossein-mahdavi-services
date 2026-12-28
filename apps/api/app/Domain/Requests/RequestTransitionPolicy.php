<?php

declare(strict_types=1);

namespace App\Domain\Requests;

use App\Enums\RequestStatus;

final class RequestTransitionPolicy
{
    /**
     * @var array<string, list<RequestStatus>>
     */
    private const ALLOWED = [
        'new' => [RequestStatus::Reviewing, RequestStatus::Cancelled],
        'reviewing' => [
            RequestStatus::ContactNeeded,
            RequestStatus::InProgress,
            RequestStatus::Cancelled,
        ],
        'contact_needed' => [
            RequestStatus::Reviewing,
            RequestStatus::InProgress,
            RequestStatus::Cancelled,
        ],
        'in_progress' => [
            RequestStatus::ContactNeeded,
            RequestStatus::Completed,
            RequestStatus::Cancelled,
        ],
        'completed' => [],
        'cancelled' => [],
    ];

    public function allows(RequestStatus $current, RequestStatus $target): bool
    {
        return in_array($target, self::ALLOWED[$current->value], true);
    }

    /**
     * @return list<RequestStatus>
     */
    public function allowedFrom(RequestStatus $current): array
    {
        return self::ALLOWED[$current->value];
    }
}
