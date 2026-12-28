<?php

declare(strict_types=1);

namespace App\Enums;

enum RequestStatus: string
{
    case New = 'new';
    case Reviewing = 'reviewing';
    case ContactNeeded = 'contact_needed';
    case InProgress = 'in_progress';
    case Completed = 'completed';
    case Cancelled = 'cancelled';
}
