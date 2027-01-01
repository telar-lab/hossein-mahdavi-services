<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('articles', function (Blueprint $table): void {
            $table->char('content_revision_hash', 64)->nullable();
            $table->char('technical_review_approved_revision_hash', 64)->nullable();
            $table->timestamp('technical_review_approved_at')->nullable();
            $table->foreignId('technical_review_approved_by')->nullable()->constrained('users')->nullOnDelete();
            $table->char('editorial_approved_revision_hash', 64)->nullable();
            $table->timestamp('editorial_approved_at')->nullable();
            $table->foreignId('editorial_approved_by')->nullable()->constrained('users')->nullOnDelete();
        });

        Schema::create('article_publication_reviews', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('article_id')->constrained('articles')->restrictOnDelete();
            $table->foreignId('reviewer_user_id')->constrained('users')->restrictOnDelete();
            $table->string('review_type', 16);
            $table->char('reviewed_revision_hash', 64);
            $table->text('reviewer_qualification')->nullable();
            $table->string('outcome', 24);
            $table->text('notes')->nullable();
            $table->timestamps();
            $table->index(['article_id', 'review_type', 'reviewed_revision_hash', 'id'], 'article_pub_review_revision_idx');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('article_publication_reviews');
        Schema::table('articles', function (Blueprint $table): void {
            $table->dropConstrainedForeignId('technical_review_approved_by');
            $table->dropConstrainedForeignId('editorial_approved_by');
            $table->dropColumn([
                'content_revision_hash',
                'technical_review_approved_revision_hash',
                'technical_review_approved_at',
                'editorial_approved_revision_hash',
                'editorial_approved_at',
            ]);
        });
    }
};
