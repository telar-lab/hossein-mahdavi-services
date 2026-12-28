<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('notification_templates', function (Blueprint $table): void {
            $table->string('template_key', 100)->after('event_key');
            $table->json('variables')->nullable()->after('body');
        });

        Schema::create('notification_configurations', function (Blueprint $table): void {
            $table->id();
            $table->boolean('global_enabled')->default(false);
            $table->json('event_rules')->nullable();
            $table->string('connection_state', 24)->default('not_configured');
            $table->string('sender_line_masked')->nullable();
            $table->decimal('balance', 12, 2)->nullable();
            $table->timestamp('balance_checked_at')->nullable();
            $table->timestamp('last_successful_test_at')->nullable();
            $table->string('environment', 16)->default('unavailable');
            $table->timestamps();
        });

        Schema::create('notification_recipients', function (Blueprint $table): void {
            $table->id();
            $table->string('label', 100);
            $table->longText('phone_encrypted');
            $table->char('phone_hash', 64)->unique();
            $table->string('masked_phone', 32);
            $table->boolean('verified')->default(false);
            $table->timestamp('verified_at')->nullable();
            $table->boolean('enabled')->default(false);
            $table->json('event_keys')->nullable();
            $table->timestamps();
            $table->index(['verified', 'enabled']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('notification_recipients');
        Schema::dropIfExists('notification_configurations');
        Schema::table('notification_templates', function (Blueprint $table): void {
            $table->dropColumn(['template_key', 'variables']);
        });
    }
};
