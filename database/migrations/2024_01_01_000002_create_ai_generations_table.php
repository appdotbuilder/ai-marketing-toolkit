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
        Schema::create('ai_generations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->enum('type', [
                'landing_page',
                'veo3_prompt',
                'wa_testimonial',
                'affiliate_script',
                'ads_image',
                'hpp_calculation',
                'sales_report',
                'stock_management',
                'location_analysis'
            ]);
            $table->json('input_data');
            $table->longText('generated_content');
            $table->integer('tokens_used')->default(1);
            $table->timestamps();
            
            $table->index(['user_id', 'type']);
            $table->index('created_at');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('ai_generations');
    }
};