<?php

declare(strict_types=1);

namespace App\Console\Commands;

use App\Services\Notifications\NotificationOutboxProcessor;
use Illuminate\Console\Command;

final class ProcessNotificationOutbox extends Command
{
    protected $signature = 'notifications:process-outbox {--limit=25}';

    protected $description = 'Process eligible notification outbox items when every provider and content gate is approved.';

    public function handle(NotificationOutboxProcessor $processor): int
    {
        $limit = (int) $this->option('limit');
        if ($limit < 1 || $limit > 100) {
            $this->error('The limit must be between 1 and 100.');
            return self::INVALID;
        }

        $result = $processor->process($limit);
        $this->line(json_encode($result, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));

        return self::SUCCESS;
    }
}
