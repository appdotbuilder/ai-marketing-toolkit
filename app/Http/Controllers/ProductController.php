<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreProductRequest;
use App\Http\Requests\UpdateProductRequest;
use App\Models\Product;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class ProductController extends Controller
{
    /**
     * Display a listing of the products.
     */
    public function index()
    {
        $products = Auth::user()->products()
            ->withCount('sales')
            ->paginate(10);

        return Inertia::render('business/products/index', [
            'products' => $products
        ]);
    }

    /**
     * Show the form for creating a new product.
     */
    public function create()
    {
        return Inertia::render('business/products/create');
    }

    /**
     * Store a newly created product.
     */
    public function store(StoreProductRequest $request)
    {
        $product = Auth::user()->products()->create($request->validated());

        return redirect()->route('products.show', $product)
            ->with('success', 'Produk berhasil ditambahkan!');
    }

    /**
     * Display the specified product.
     */
    public function show(Product $product)
    {
        // Ensure user can only view their own products
        if ($product->user_id !== Auth::id()) {
            abort(403);
        }

        $product->load(['sales' => function($query) {
            $query->latest()->limit(10);
        }]);

        return Inertia::render('business/products/show', [
            'product' => $product,
            'recent_sales' => $product->sales,
            'low_stock_alert' => $product->isLowStock(),
        ]);
    }

    /**
     * Show the form for editing the product.
     */
    public function edit(Product $product)
    {
        // Ensure user can only edit their own products
        if ($product->user_id !== Auth::id()) {
            abort(403);
        }

        return Inertia::render('business/products/edit', [
            'product' => $product
        ]);
    }

    /**
     * Update the specified product.
     */
    public function update(UpdateProductRequest $request, Product $product)
    {
        // Ensure user can only update their own products
        if ($product->user_id !== Auth::id()) {
            abort(403);
        }

        $product->update($request->validated());

        return redirect()->route('products.show', $product)
            ->with('success', 'Produk berhasil diupdate!');
    }

    /**
     * Remove the specified product.
     */
    public function destroy(Product $product)
    {
        // Ensure user can only delete their own products
        if ($product->user_id !== Auth::id()) {
            abort(403);
        }

        $product->delete();

        return redirect()->route('products.index')
            ->with('success', 'Produk berhasil dihapus!');
    }
}