<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('article_technical_reviewers', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('user_id')->unique()->constrained()->restrictOnDelete();
            $table->string('qualification_name', 255);
            $table->string('evidence_reference', 2048);
            $table->string('qualification_policy_version', 64);
            $table->string('owner_approval_reference', 2048);
            $table->foreignId('approved_by_user_id')->constrained('users')->restrictOnDelete();
            $table->timestamp('approved_at');
            $table->boolean('is_active')->default(true);
            $table->timestamps();
            $table->index(['is_active', 'approved_at']);
        });

        Schema::create('article_technical_reviews', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('article_id')->constrained('articles')->restrictOnDelete();
            $table->foreignId('reviewer_user_id')->constrained('users')->restrictOnDelete();
            $table->foreignId('technical_reviewer_id')->constrained('article_technical_reviewers')->restrictOnDelete();
            $table->string('qualification_snapshot', 255);
            $table->string('qualification_evidence_reference', 2048);
            $table->string('qualification_policy_version_snapshot', 64);
            $table->string('owner_approval_reference_snapshot', 2048);
            $table->unsignedBigInteger('eligibility_approved_by_user_id');
            $table->foreign('eligibility_approved_by_user_id', 'article_review_approver_fk')->references('id')->on('users')->restrictOnDelete();
            $table->char('content_revision_hash', 64);
            $table->string('outcome', 24);
            $table->text('decision_notes');
            $table->timestamp('decided_at');
            $table->timestamp('revoked_at')->nullable();
            $table->timestamps();
            $table->index(['article_id', 'content_revision_hash', 'outcome'], 'article_review_revision_idx');
        });

        Schema::table('articles', function (Blueprint $table): void {
            $table->foreignId('editorial_approved_by_user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('editorial_approved_at')->nullable();
            $table->char('current_revision_hash', 64)->nullable()->index();
        });
    }

    public function down(): void
    {
        Schema::table('articles', function (Blueprint $table): void {
            $table->dropConstrainedForeignId('editorial_approved_by_user_id');
            $table->dropColumn(['editorial_approved_at', 'current_revision_hash']);
        });
        Schema::dropIfExists('article_technical_reviews');
        Schema::dropIfExists('article_technical_reviewers');
    }
};
