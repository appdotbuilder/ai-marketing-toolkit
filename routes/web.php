<?php

use App\Http\Controllers\AiToolsController;
use App\Http\Controllers\ProductController;

use App\Http\Controllers\SalesController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/health-check', function () {
    return response()->json([
        'status' => 'ok',
        'timestamp' => now()->toISOString(),
    ]);
})->name('health-check');

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        $user = auth()->user();
        
        $stats = [
            'total_generations' => $user->aiGenerations()->count(),
            'total_products' => $user->products()->count(),
            'total_sales' => $user->sales()->count(),
            'recent_generations' => $user->aiGenerations()
                ->latest()
                ->limit(5)
                ->get(['id', 'type', 'created_at']),
        ];
        
        return Inertia::render('dashboard', [
            'user' => $user,
            'stats' => $stats,
        ]);
    })->name('dashboard');

    // AI Tools Routes
    Route::prefix('ai-tools')->name('ai-tools.')->group(function () {
        Route::get('/', [AiToolsController::class, 'index'])->name('index');
        Route::post('/', [AiToolsController::class, 'store'])->name('store');
    });

    // Business Management Routes
    Route::prefix('business')->name('business.')->group(function () {
        // Product Management
        Route::resource('products', ProductController::class);
        Route::get('hpp-calculator', function () {
            $user = auth()->user();
            
            if (!$user->canUseFeature()) {
                return back()->with('error', 'Tokens habis! Upgrade ke Pro untuk melanjutkan.');
            }

            /** @var \Illuminate\Database\Eloquent\Collection<int, \App\Models\Product> $products */
            $products = $user->products()->with('sales')->get();
            
            $hppData = $products->map(function (\App\Models\Product $product) {
                $totalSales = $product->sales->sum('total_amount');
                $totalCost = $product->sales->sum('quantity') * $product->cost_price;
                $profit = $totalSales - $totalCost;
                $profitMargin = $totalSales > 0 ? ($profit / $totalSales) * 100 : 0;
                
                return [
                    'product_name' => $product->name,
                    'cost_price' => $product->cost_price,
                    'selling_price' => $product->selling_price,
                    'total_sales' => $totalSales,
                    'total_cost' => $totalCost,
                    'profit' => $profit,
                    'profit_margin' => round($profitMargin, 2),
                    'units_sold' => $product->sales->sum('quantity'),
                ];
            });

            // Create AI generation record
            $user->aiGenerations()->create([
                'type' => 'hpp_calculation',
                'input_data' => ['products_count' => $products->count()],
                'generated_content' => json_encode($hppData),
                'tokens_used' => 1,
            ]);
            
            $user->consumeToken();

            return \Inertia\Inertia::render('business/hpp-calculator', [
                'hpp_data' => $hppData,
                'summary' => [
                    'total_products' => $products->count(),
                    'total_revenue' => $hppData->sum('total_sales'),
                    'total_cost' => $hppData->sum('total_cost'),
                    'total_profit' => $hppData->sum('profit'),
                    'average_margin' => $hppData->avg(function ($item) {
                        return $item['profit_margin'];
                    }),
                ]
            ]);
        })->name('hpp-calculator');
        
        // Sales Management
        Route::resource('sales', SalesController::class)->only(['index', 'create', 'store']);
        Route::post('sales/report', [SalesController::class, 'store'])->name('sales.report');
        
        // Location Analysis (placeholder for now)
        Route::get('location-analysis', function () {
            $user = auth()->user();
            
            if (!$user->canUseFeature()) {
                return back()->with('error', 'Tokens habis! Upgrade ke Pro untuk melanjutkan.');
            }
            
            // Simulate location analysis
            $analysisData = [
                'recommended_locations' => [
                    [
                        'name' => 'Jl. Sudirman, Jakarta Pusat',
                        'score' => 95,
                        'factors' => ['High foot traffic', 'Business district', 'Good accessibility'],
                        'estimated_revenue' => 'Rp 50-80 juta/bulan'
                    ],
                    [
                        'name' => 'Mall Kelapa Gading, Jakarta Utara',
                        'score' => 88,
                        'factors' => ['Shopping center', 'Middle-upper market', 'Weekend crowds'],
                        'estimated_revenue' => 'Rp 40-60 juta/bulan'
                    ],
                    [
                        'name' => 'Jl. Cihampelas, Bandung',
                        'score' => 82,
                        'factors' => ['Tourist area', 'Lower rent cost', 'Young demographic'],
                        'estimated_revenue' => 'Rp 25-40 juta/bulan'
                    ],
                ],
                'analysis_factors' => [
                    'demographic' => 'Middle class, age 25-45',
                    'competition' => 'Medium density',
                    'accessibility' => 'Public transport available',
                    'cost_structure' => 'Rent: 10-15% of revenue'
                ]
            ];
            
            // Create AI generation record
            $user->aiGenerations()->create([
                'type' => 'location_analysis',
                'input_data' => ['business_type' => 'general'],
                'generated_content' => json_encode($analysisData),
                'tokens_used' => 1,
            ]);
            
            $user->consumeToken();
            
            return Inertia::render('business/location-analysis', [
                'analysis_data' => $analysisData
            ]);
        })->name('location-analysis');
    });
    
    // AI Tools individual pages
    Route::get('/ai-tools/landing-page', function () {
        return Inertia::render('ai-tools/landing-page-form');
    })->name('ai-tools.landing-page.form');
    
    Route::get('/ai-tools/veo3-prompt', function () {
        return Inertia::render('ai-tools/veo3-prompt-form');
    })->name('ai-tools.veo3-prompt.form');
    
    Route::get('/ai-tools/wa-testimonial', function () {
        return Inertia::render('ai-tools/wa-testimonial-form');
    })->name('ai-tools.wa-testimonial.form');
    
    Route::get('/ai-tools/affiliate-script', function () {
        return Inertia::render('ai-tools/affiliate-script-form');
    })->name('ai-tools.affiliate-script.form');
    
    Route::get('/ai-tools/ads-image', function () {
        return Inertia::render('ai-tools/ads-image-form');
    })->name('ai-tools.ads-image.form');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';