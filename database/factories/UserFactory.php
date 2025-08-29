<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\User>
 */
class UserFactory extends Factory
{
    /**
     * The current password being used by the factory.
     */
    protected static ?string $password;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => fake()->name(),
            'email' => fake()->unique()->safeEmail(),
            'email_verified_at' => now(),
            'password' => static::$password ??= Hash::make('password'),
            'tokens' => fake()->numberBetween(0, 10),
            'is_pro' => fake()->boolean(20), // 20% chance of being pro
            'pro_expires_at' => fake()->optional(0.2)->dateTimeBetween('now', '+1 year'),
            'subscription_type' => fake()->optional(0.2)->randomElement(['monthly', 'yearly']),
            'remember_token' => Str::random(10),
        ];
    }

    /**
     * Indicate that the model's email address should be unverified.
     */
    public function unverified(): static
    {
        return $this->state(fn (array $attributes) => [
            'email_verified_at' => null,
        ]);
    }

    /**
     * Indicate that the user is a pro member.
     */
    public function pro(): static
    {
        return $this->state(fn (array $attributes) => [
            'tokens' => fake()->numberBetween(50, 1000),
            'is_pro' => true,
            'pro_expires_at' => fake()->dateTimeBetween('+1 month', '+1 year'),
            'subscription_type' => fake()->randomElement(['monthly', 'yearly']),
        ]);
    }

    /**
     * Indicate that the user has no tokens left.
     */
    public function noTokens(): static
    {
        return $this->state(fn (array $attributes) => [
            'tokens' => 0,
            'is_pro' => false,
            'pro_expires_at' => null,
            'subscription_type' => null,
        ]);
    }

    /**
     * Indicate that the user is a new trial user.
     */
    public function trialUser(): static
    {
        return $this->state(fn (array $attributes) => [
            'tokens' => 5,
            'is_pro' => false,
            'pro_expires_at' => null,
            'subscription_type' => null,
        ]);
    }
}