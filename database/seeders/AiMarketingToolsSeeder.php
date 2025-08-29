<?php

namespace Database\Seeders;

use App\Models\AiGeneration;
use App\Models\Product;
use App\Models\Sale;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AiMarketingToolsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create demo users
        $demoUser = User::create([
            'name' => 'Demo User',
            'email' => 'demo@aimarketing.com',
            'email_verified_at' => now(),
            'password' => Hash::make('password'),
            'tokens' => 5,
            'is_pro' => false,
        ]);

        $proUser = User::create([
            'name' => 'Pro User',
            'email' => 'pro@aimarketing.com',
            'email_verified_at' => now(),
            'password' => Hash::make('password'),
            'tokens' => 1000,
            'is_pro' => true,
            'pro_expires_at' => now()->addYear(),
            'subscription_type' => 'yearly',
        ]);

        // Create additional users
        $regularUsers = User::factory(8)->trialUser()->create();
        $proUsers = User::factory(3)->pro()->create();

        $allUsers = collect([$demoUser, $proUser])->concat($regularUsers)->concat($proUsers);

        // Create products for each user
        $allUsers->each(function ($user) {
            $products = Product::factory(random_int(3, 8))->create([
                'user_id' => $user->id
            ]);

            // Create some low stock products
            Product::factory(2)->lowStock()->create([
                'user_id' => $user->id
            ]);

            // Create sales for some products
            $products->take(random_int(2, 5))->each(function ($product) use ($user) {
                Sale::factory(random_int(1, 10))->create([
                    'user_id' => $user->id,
                    'product_id' => $product->id,
                    'unit_price' => $product->selling_price,
                ]);
            });
        });

        // Create AI generations for users
        $allUsers->each(function ($user) {
            // Landing page generations
            AiGeneration::factory(random_int(1, 3))->landingPage()->create([
                'user_id' => $user->id
            ]);

            // WhatsApp testimonial generations
            AiGeneration::factory(random_int(1, 2))->waTestimonial()->create([
                'user_id' => $user->id
            ]);

            // Other random generations
            AiGeneration::factory(random_int(2, 5))->create([
                'user_id' => $user->id
            ]);
        });

        // Create some sample AI generations with realistic content
        AiGeneration::create([
            'user_id' => $demoUser->id,
            'type' => 'landing_page',
            'input_data' => [
                'product_name' => 'Kursus Digital Marketing Online',
                'product_description' => 'Kursus lengkap digital marketing untuk UMKM',
                'target_audience' => 'Pemilik UMKM yang ingin meningkatkan penjualan online',
                'key_benefits' => [
                    'Meningkatkan penjualan hingga 300%',
                    'Strategi marketing terpadu',
                    'Mentor berpengalaman',
                    'Akses seumur hidup'
                ]
            ],
            'generated_content' => "# Landing Page: Kursus Digital Marketing Online\n\n## Hero Section\n**Headline:** Revolusi Pemilik UMKM yang ingin meningkatkan penjualan online dengan Kursus Digital Marketing Online!\n\n**Subheadline:** Kursus lengkap digital marketing untuk UMKM\n\n## Key Benefits\n✅ Meningkatkan penjualan hingga 300%\n✅ Strategi marketing terpadu\n✅ Mentor berpengalaman\n✅ Akses seumur hidup",
            'tokens_used' => 1,
        ]);

        AiGeneration::create([
            'user_id' => $demoUser->id,
            'type' => 'wa_testimonial',
            'input_data' => [
                'product_name' => 'Serum Wajah Anti-Aging',
                'customer_name' => 'Sari',
                'satisfaction_level' => 'amazing',
                'key_points' => [
                    'Hasil terlihat dalam 2 minggu',
                    'Kulit jadi lebih kencang',
                    'Kemasan premium'
                ]
            ],
            'generated_content' => "# WhatsApp Testimonial Generator\n\n## Testimonial Message:\n\n---\n\nHalo! Saya Sari mau share pengalaman saya dengan Serum Wajah Anti-Aging 🤩\n\n✅ Hasil terlihat dalam 2 minggu\n✅ Kulit jadi lebih kencang\n✅ Kemasan premium\n\nHonestly, saya amazing banget dengan hasilnya! Buat yang masih ragu-ragu, seriously this is worth it 💯\n\nThanks banget ya untuk produk yang berkualitas! Definitely will recommend to my friends! 🙌",
            'tokens_used' => 1,
        ]);
    }
}