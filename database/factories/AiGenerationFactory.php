<?php

namespace Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\AiGeneration>
 */
class AiGenerationFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $types = [
            'landing_page',
            'veo3_prompt',
            'wa_testimonial',
            'affiliate_script',
            'ads_image',
            'hpp_calculation',
            'sales_report',
            'stock_management',
            'location_analysis'
        ];

        return [
            'user_id' => User::factory(),
            'type' => fake()->randomElement($types),
            'input_data' => [
                'product_name' => fake()->words(3, true),
                'target_audience' => fake()->sentence(5),
                'description' => fake()->paragraph(),
            ],
            'generated_content' => fake()->paragraphs(3, true),
            'tokens_used' => fake()->numberBetween(1, 3),
        ];
    }

    /**
     * Indicate that the generation is for landing page.
     */
    public function landingPage(): static
    {
        return $this->state(fn (array $attributes) => [
            'type' => 'landing_page',
            'input_data' => [
                'product_name' => fake()->words(3, true),
                'product_description' => fake()->paragraph(),
                'target_audience' => fake()->sentence(5),
                'key_benefits' => fake()->sentences(3),
            ],
        ]);
    }

    /**
     * Indicate that the generation is for WhatsApp testimonial.
     */
    public function waTestimonial(): static
    {
        return $this->state(fn (array $attributes) => [
            'type' => 'wa_testimonial',
            'input_data' => [
                'product_name' => fake()->words(3, true),
                'customer_name' => fake()->firstName(),
                'satisfaction_level' => fake()->randomElement(['good', 'great', 'excellent', 'amazing']),
                'key_points' => fake()->sentences(2),
            ],
        ]);
    }
}