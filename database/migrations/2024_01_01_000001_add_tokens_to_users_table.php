<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->integer('tokens')->default(5)->comment('Number of available tokens for AI features');
            $table->boolean('is_pro')->default(false)->comment('Whether user has pro subscription');
            $table->timestamp('pro_expires_at')->nullable()->comment('Pro subscription expiry date');
            $table->enum('subscription_type', ['monthly', 'yearly'])->nullable()->comment('Type of subscription');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['tokens', 'is_pro', 'pro_expires_at', 'subscription_type']);
        });
    }
};