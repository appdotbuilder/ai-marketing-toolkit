<?php

namespace Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Product>
 */
class ProductFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $categories = [
            'Fashion',
            'Elektronik',
            'Makanan & Minuman',
            'Kesehatan & Kecantikan',
            'Peralatan Rumah Tangga',
            'Otomotif',
            'Olahraga',
            'Mainan & Hobi'
        ];

        $costPrice = fake()->randomFloat(2, 10000, 500000);
        $markup = fake()->randomFloat(2, 1.2, 2.5);
        $sellingPrice = $costPrice * $markup;

        return [
            'user_id' => User::factory(),
            'name' => fake()->words(3, true),
            'description' => fake()->paragraph(),
            'cost_price' => $costPrice,
            'selling_price' => $sellingPrice,
            'stock_quantity' => fake()->numberBetween(0, 100),
            'minimum_stock' => fake()->numberBetween(5, 20),
            'category' => fake()->randomElement($categories),
            'sku' => strtoupper(fake()->bothify('??-####')),
            'is_active' => fake()->boolean(85),
        ];
    }

    /**
     * Indicate that the product is out of stock.
     */
    public function outOfStock(): static
    {
        return $this->state(fn (array $attributes) => [
            'stock_quantity' => 0,
        ]);
    }

    /**
     * Indicate that the product is low stock.
     */
    public function lowStock(): static
    {
        return $this->state(fn (array $attributes) => [
            'stock_quantity' => fake()->numberBetween(1, 5),
            'minimum_stock' => fake()->numberBetween(10, 20),
        ]);
    }

    /**
     * Indicate that the product is premium priced.
     */
    public function premium(): static
    {
        return $this->state(fn (array $attributes) => [
            'cost_price' => fake()->randomFloat(2, 500000, 2000000),
            'selling_price' => fake()->randomFloat(2, 1000000, 5000000),
            'category' => fake()->randomElement(['Elektronik', 'Fashion', 'Kesehatan & Kecantikan']),
        ]);
    }
}