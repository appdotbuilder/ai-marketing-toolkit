<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreSaleRequest;
use App\Models\Product;
use App\Models\Sale;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class SalesController extends Controller
{
    /**
     * Display sales dashboard with reports.
     */
    public function index(Request $request)
    {
        $user = Auth::user();
        
        $period = $request->get('period', 'month');
        $startDate = $this->getStartDate($period);
        
        $sales = $user->sales()
            ->with('product')
            ->where('sale_date', '>=', $startDate)
            ->orderBy('sale_date', 'desc')
            ->paginate(20);

        $stats = $user->sales()
            ->where('sale_date', '>=', $startDate)
            ->select([
                DB::raw('COUNT(*) as total_sales'),
                DB::raw('SUM(total_amount) as total_revenue'),
                DB::raw('SUM(quantity) as total_units'),
                DB::raw('AVG(total_amount) as avg_order_value')
            ])
            ->first();

        $dailySales = $user->sales()
            ->where('sale_date', '>=', $startDate)
            ->select([
                DB::raw('DATE(sale_date) as date'),
                DB::raw('SUM(total_amount) as revenue'),
                DB::raw('COUNT(*) as orders')
            ])
            ->groupBy('date')
            ->orderBy('date')
            ->get();

        $topProducts = $user->sales()
            ->with('product')
            ->where('sale_date', '>=', $startDate)
            ->select([
                'product_id',
                DB::raw('SUM(quantity) as total_quantity'),
                DB::raw('SUM(total_amount) as total_revenue')
            ])
            ->groupBy('product_id')
            ->orderBy('total_revenue', 'desc')
            ->limit(5)
            ->get();

        return Inertia::render('business/sales/index', [
            'sales' => $sales,
            'stats' => $stats,
            'daily_sales' => $dailySales,
            'top_products' => $topProducts,
            'period' => $period,
        ]);
    }

    /**
     * Show form to create new sale.
     */
    public function create()
    {
        $products = Auth::user()->products()
            ->where('is_active', true)
            ->where('stock_quantity', '>', 0)
            ->get();

        return Inertia::render('business/sales/create', [
            'products' => $products
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        // Check if this is a report generation request
        if ($request->has('generate_report')) {
            return $this->generateReport($request);
        }
        
        // Otherwise, handle as regular sale creation
        $validated = $request->validate([
            'product_id' => 'required|exists:products,id',
            'quantity' => 'required|integer|min:1',
            'unit_price' => 'required|numeric|min:0',
            'customer_name' => 'nullable|string|max:255',
            'customer_email' => 'nullable|email|max:255',
            'notes' => 'nullable|string|max:500',
            'sale_date' => 'nullable|date',
        ]);
        
        $product = Product::findOrFail($validated['product_id']);
        
        // Check if user owns the product
        if ($product->user_id !== Auth::id()) {
            abort(403);
        }

        // Check stock
        if ($product->stock_quantity < $validated['quantity']) {
            return back()->with('error', 'Stok tidak mencukupi!');
        }

        $totalAmount = $validated['quantity'] * $validated['unit_price'];

        $sale = Auth::user()->sales()->create([
            'product_id' => $validated['product_id'],
            'quantity' => $validated['quantity'],
            'unit_price' => $validated['unit_price'],
            'total_amount' => $totalAmount,
            'customer_name' => $validated['customer_name'],
            'customer_email' => $validated['customer_email'],
            'notes' => $validated['notes'],
            'sale_date' => $validated['sale_date'] ?? now(),
        ]);

        // Update product stock
        $product->decrement('stock_quantity', $validated['quantity']);

        return redirect()->route('sales.index')
            ->with('success', 'Penjualan berhasil dicatat!');
    }

    /**
     * Generate sales report.
     */
    protected function generateReport(Request $request)
    {
        $user = Auth::user();
        
        if (!$user->canUseFeature()) {
            return back()->with('error', 'Tokens habis! Upgrade ke Pro untuk melanjutkan.');
        }

        $period = $request->get('period', 'month');
        $startDate = $this->getStartDate($period);

        $reportData = [
            'period' => $period,
            'start_date' => $startDate->format('Y-m-d'),
            'end_date' => now()->format('Y-m-d'),
        ];

        // Get comprehensive sales data
        /** @var \Illuminate\Database\Eloquent\Collection<int, \App\Models\Sale> $sales */
        $sales = $user->sales()
            ->with('product')
            ->where('sale_date', '>=', $startDate)
            ->get();

        $summary = [
            'total_sales' => $sales->count(),
            'total_revenue' => $sales->sum('total_amount'),
            'total_units' => $sales->sum('quantity'),
            'avg_order_value' => $sales->avg('total_amount'),
            'best_selling_day' => $sales->groupBy(function (\App\Models\Sale $sale) {
                    return $sale->sale_date->format('Y-m-d');
                })
                ->sortByDesc(function ($group) {
                    return $group->sum('total_amount');
                })
                ->keys()
                ->first(),
        ];

        $productPerformance = $sales->groupBy('product_id')->map(function ($productSales) {
            /** @var \App\Models\Sale $firstSale */
            $firstSale = $productSales->first();
            $product = $firstSale->product;
            return [
                'product_name' => $product->name,
                'total_sold' => $productSales->sum('quantity'),
                'total_revenue' => $productSales->sum('total_amount'),
                'avg_price' => $productSales->avg('unit_price'),
                'profit_margin' => $product->profit_margin,
            ];
        })->sortByDesc('total_revenue');

        $generatedContent = [
            'summary' => $summary,
            'product_performance' => $productPerformance,
            'recommendations' => $this->generateRecommendations($summary, $productPerformance),
        ];

        // Create AI generation record
        $user->aiGenerations()->create([
            'type' => 'sales_report',
            'input_data' => $reportData,
            'generated_content' => json_encode($generatedContent),
            'tokens_used' => 1,
        ]);
        
        $user->consumeToken();

        return Inertia::render('business/sales/report', [
            'report_data' => $generatedContent,
            'period' => $period,
        ]);
    }

    /**
     * Generate recommendations based on sales data.
     */
    protected function generateRecommendations($summary, $productPerformance): array
    {
        $recommendations = [];

        if ($summary['total_sales'] < 10) {
            $recommendations[] = "🚀 Tingkatkan marketing untuk meningkatkan jumlah penjualan";
        }

        if ($summary['avg_order_value'] < 100000) {
            $recommendations[] = "💰 Pertimbangkan bundling produk atau upselling untuk meningkatkan nilai rata-rata order";
        }

        $topProduct = $productPerformance->first();
        if ($topProduct && $topProduct['profit_margin'] < 20) {
            $recommendations[] = "📊 Review pricing strategy untuk produk best-seller Anda";
        }

        if ($productPerformance->count() > 5) {
            $lowPerformers = $productPerformance->slice(-2);
            $recommendations[] = "🎯 Fokus promosi untuk produk: " . $lowPerformers->pluck('product_name')->join(', ');
        }

        return $recommendations ?: ["✅ Performa penjualan Anda sudah baik! Pertahankan konsistensi."];
    }

    /**
     * Get start date based on period.
     */
    protected function getStartDate($period): Carbon
    {
        return match($period) {
            'week' => now()->subWeek(),
            'month' => now()->subMonth(),
            'quarter' => now()->subQuarter(),
            'year' => now()->subYear(),
            default => now()->subMonth(),
        };
    }
}