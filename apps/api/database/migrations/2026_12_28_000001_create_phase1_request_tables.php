<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('users', function (Blueprint $table): void {
            $table->id();
            $table->string('name');
            $table->string('email')->nullable()->unique();
            $table->string('phone')->nullable()->unique();
            $table->string('password');
            $table->string('role', 32)->default('admin');
            $table->boolean('is_active')->default(true);
            $table->timestamp('email_verified_at')->nullable();
            $table->rememberToken();
            $table->timestamps();
        });

        Schema::create('password_reset_tokens', function (Blueprint $table): void {
            $table->string('email')->primary();
            $table->string('token');
            $table->timestamp('created_at')->nullable();
        });

        Schema::create('sessions', function (Blueprint $table): void {
            $table->string('id')->primary();
            $table->foreignId('user_id')->nullable()->index();
            $table->string('ip_address', 45)->nullable();
            $table->text('user_agent')->nullable();
            $table->longText('payload');
            $table->unsignedInteger('last_activity')->index();
        });

        Schema::create('service_categories', function (Blueprint $table): void {
            $table->id();
            $table->string('name');
            $table->string('slug')->unique();
            $table->text('description')->nullable();
            $table->unsignedInteger('display_order')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        Schema::create('services', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('category_id')->nullable()->constrained('service_categories')->nullOnDelete();
            $table->unsignedBigInteger('featured_media_id')->nullable(); // FK is added with the approved media table migration.
            $table->string('title');
            $table->string('slug')->unique();
            $table->text('summary')->nullable();
            $table->longText('description');
            $table->string('status', 24)->default('draft');
            $table->boolean('is_active')->default(false);
            $table->unsignedInteger('display_order')->default(0);
            $table->string('seo_title')->nullable();
            $table->text('seo_description')->nullable();
            $table->timestamp('published_at')->nullable();
            $table->timestamps();
            $table->softDeletes();
            $table->index(['status', 'is_active', 'display_order']);
        });

        Schema::create('service_requests', function (Blueprint $table): void {
            $table->id();
            $table->char('request_reference', 22)->unique();
            $table->string('full_name');
            $table->string('normalized_phone')->index();
            $table->foreignId('service_id')->constrained('services')->restrictOnDelete();
            $table->string('service_title_snapshot');
            $table->string('city');
            $table->string('area');
            $table->text('address')->nullable();
            $table->longText('description')->nullable();
            $table->string('preferred_contact_time', 16)->nullable();
            $table->char('idempotency_key_hash', 64)->unique();
            $table->char('idempotency_payload_fingerprint', 64);
            $table->string('idempotency_fingerprint_version', 32);
            $table->string('status', 32)->default('new')->index();
            $table->timestamps();
            $table->softDeletes();
            $table->index(['created_at', 'id']);
            $table->index(['status', 'created_at']);
        });

        Schema::create('request_status_histories', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('service_request_id')->constrained('service_requests')->restrictOnDelete();
            $table->string('actor_type', 16);
            $table->foreignId('actor_user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('actor_label_snapshot', 48);
            $table->string('old_status', 32)->nullable();
            $table->string('new_status', 32);
            $table->text('note')->nullable();
            $table->timestamp('created_at')->useCurrent();
            $table->index(['service_request_id', 'created_at', 'id']);
        });

        Schema::create('notification_templates', function (Blueprint $table): void {
            $table->id();
            $table->string('event_key', 100);
            $table->string('channel', 16);
            $table->string('locale', 12);
            $table->unsignedSmallInteger('version');
            $table->longText('body');
            $table->string('provider_template_id')->nullable();
            $table->string('status', 24)->default('draft');
            $table->timestamps();
            $table->unique(['event_key', 'channel', 'locale', 'version'], 'notification_template_version_unique');
        });

        Schema::create('notification_outbox', function (Blueprint $table): void {
            $table->id();
            $table->string('event_key', 100);
            $table->string('aggregate_type', 80);
            $table->unsignedBigInteger('aggregate_id');
            $table->char('notification_key_hash', 64)->unique();
            $table->string('recipient_type', 24);
            $table->longText('recipient_ref_encrypted');
            $table->foreignId('template_version_id')->nullable()->constrained('notification_templates')->restrictOnDelete();
            $table->longText('payload_snapshot_encrypted');
            $table->string('status', 24)->default('pending');
            $table->timestamp('available_at')->useCurrent();
            $table->timestamp('lease_expires_at')->nullable();
            $table->timestamps();
            $table->index(['status', 'available_at']);
        });

        Schema::create('notification_attempts', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('notification_id')->constrained('notification_outbox')->restrictOnDelete();
            $table->unsignedSmallInteger('attempt_number');
            $table->string('provider_key', 48);
            $table->string('provider_message_id')->nullable();
            $table->string('status', 24);
            $table->string('safe_result_code', 80)->nullable();
            $table->timestamp('submitted_at')->nullable();
            $table->timestamp('completed_at')->nullable();
            $table->timestamp('next_retry_at')->nullable();
            $table->timestamp('created_at')->useCurrent();
            $table->unique(['notification_id', 'attempt_number'], 'notification_attempt_number_unique');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('notification_attempts');
        Schema::dropIfExists('notification_outbox');
        Schema::dropIfExists('notification_templates');
        Schema::dropIfExists('request_status_histories');
        Schema::dropIfExists('service_requests');
        Schema::dropIfExists('services');
        Schema::dropIfExists('service_categories');
        Schema::dropIfExists('sessions');
        Schema::dropIfExists('password_reset_tokens');
        Schema::dropIfExists('users');
    }
};
