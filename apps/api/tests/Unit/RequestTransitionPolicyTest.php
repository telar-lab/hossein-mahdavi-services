<?php

declare(strict_types=1);

namespace Tests\Unit;

use App\Domain\Requests\RequestTransitionPolicy;
use App\Enums\RequestStatus;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

final class RequestTransitionPolicyTest extends TestCase
{
    public static function allowedTransitions(): array
    {
        return [
            'new to reviewing' => [RequestStatus::New, RequestStatus::Reviewing],
            'new to cancelled' => [RequestStatus::New, RequestStatus::Cancelled],
            'reviewing to contact needed' => [RequestStatus::Reviewing, RequestStatus::ContactNeeded],
            'reviewing to in progress' => [RequestStatus::Reviewing, RequestStatus::InProgress],
            'reviewing to cancelled' => [RequestStatus::Reviewing, RequestStatus::Cancelled],
            'contact needed to reviewing' => [RequestStatus::ContactNeeded, RequestStatus::Reviewing],
            'contact needed to in progress' => [RequestStatus::ContactNeeded, RequestStatus::InProgress],
            'contact needed to cancelled' => [RequestStatus::ContactNeeded, RequestStatus::Cancelled],
            'in progress to contact needed' => [RequestStatus::InProgress, RequestStatus::ContactNeeded],
            'in progress to completed' => [RequestStatus::InProgress, RequestStatus::Completed],
            'in progress to cancelled' => [RequestStatus::InProgress, RequestStatus::Cancelled],
        ];
    }

    #[DataProvider('allowedTransitions')]
    public function test_owner_authorized_transitions_are_allowed(
        RequestStatus $current,
        RequestStatus $target,
    ): void {
        self::assertTrue((new RequestTransitionPolicy())->allows($current, $target));
    }

    public function test_terminal_states_cannot_be_reopened_or_changed(): void
    {
        $policy = new RequestTransitionPolicy();

        foreach (RequestStatus::cases() as $target) {
            self::assertFalse($policy->allows(RequestStatus::Completed, $target));
            self::assertFalse($policy->allows(RequestStatus::Cancelled, $target));
        }
    }

    public function test_noop_and_skipped_transitions_are_rejected(): void
    {
        $policy = new RequestTransitionPolicy();

        foreach (RequestStatus::cases() as $status) {
            self::assertFalse($policy->allows($status, $status));
        }

        self::assertFalse($policy->allows(RequestStatus::New, RequestStatus::InProgress));
        self::assertFalse($policy->allows(RequestStatus::Reviewing, RequestStatus::Completed));
    }
}
