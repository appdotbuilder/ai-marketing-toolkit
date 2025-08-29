<?php

namespace Database\Factories;

use App\Models\Product;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Sale>
 */
class SaleFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $quantity = fake()->numberBetween(1, 10);
        $unitPrice = fake()->randomFloat(2, 50000, 1000000);
        $totalAmount = $quantity * $unitPrice;

        return [
            'user_id' => User::factory(),
            'product_id' => Product::factory(),
            'quantity' => $quantity,
            'unit_price' => $unitPrice,
            'total_amount' => $totalAmount,
            'customer_name' => fake()->name(),
            'customer_email' => fake()->optional(0.7)->safeEmail(),
            'notes' => fake()->optional(0.3)->sentence(),
            'sale_date' => fake()->dateTimeBetween('-6 months', 'now'),
        ];
    }

    /**
     * Indicate that the sale is recent.
     */
    public function recent(): static
    {
        return $this->state(fn (array $attributes) => [
            'sale_date' => fake()->dateTimeBetween('-1 month', 'now'),
        ]);
    }

    /**
     * Indicate that the sale is a high value transaction.
     */
    public function highValue(): static
    {
        return $this->state(fn (array $attributes) => [
            'quantity' => fake()->numberBetween(5, 20),
            'unit_price' => fake()->randomFloat(2, 500000, 2000000),
            'total_amount' => $attributes['quantity'] * $attributes['unit_price'],
        ]);
    }

    /**
     * Indicate that the sale has complete customer information.
     */
    public function withCustomer(): static
    {
        return $this->state(fn (array $attributes) => [
            'customer_name' => fake()->name(),
            'customer_email' => fake()->safeEmail(),
            'notes' => fake()->sentence(),
        ]);
    }
}