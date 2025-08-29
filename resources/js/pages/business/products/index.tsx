import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';

interface Product {
    id: number;
    name: string;
    category: string;
    cost_price: number;
    selling_price: number;
    stock_quantity: number;
    minimum_stock: number;
    is_active: boolean;
    sales_count: number;
}

interface Props {
    products: {
        data: Product[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
    [key: string]: unknown;
}

export default function ProductsIndex({ products }: Props) {
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(amount);
    };

    const getStockStatus = (product: Product) => {
        if (product.stock_quantity === 0) {
            return { label: 'Habis', color: 'bg-red-100 text-red-800', icon: '❌' };
        } else if (product.stock_quantity <= product.minimum_stock) {
            return { label: 'Stok Rendah', color: 'bg-yellow-100 text-yellow-800', icon: '⚠️' };
        } else {
            return { label: 'Tersedia', color: 'bg-green-100 text-green-800', icon: '✅' };
        }
    };

    const getProfitMargin = (product: Product) => {
        if (product.selling_price <= 0) return 0;
        return ((product.selling_price - product.cost_price) / product.selling_price) * 100;
    };

    return (
        <AppShell>
            <Head title="Manajemen Stok - AI Marketing Tools" />
            
            <div className="space-y-8">
                {/* Header */}
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                            📦 Manajemen Stok
                        </h1>
                        <p className="text-gray-600 dark:text-gray-300 mt-2">
                            Kelola inventory dan monitor stok produk Anda
                        </p>
                    </div>
                    <Link
                        href="/business/products/create"
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                    >
                        ➕ Tambah Produk
                    </Link>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Total Produk</p>
                                <p className="text-2xl font-bold text-blue-600">
                                    {products.total}
                                </p>
                            </div>
                            <div className="text-3xl">📦</div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Produk Aktif</p>
                                <p className="text-2xl font-bold text-green-600">
                                    {products.data.filter(p => p.is_active).length}
                                </p>
                            </div>
                            <div className="text-3xl">✅</div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Stok Rendah</p>
                                <p className="text-2xl font-bold text-yellow-600">
                                    {products.data.filter(p => p.stock_quantity <= p.minimum_stock).length}
                                </p>
                            </div>
                            <div className="text-3xl">⚠️</div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Habis Stok</p>
                                <p className="text-2xl font-bold text-red-600">
                                    {products.data.filter(p => p.stock_quantity === 0).length}
                                </p>
                            </div>
                            <div className="text-3xl">❌</div>
                        </div>
                    </div>
                </div>

                {/* Products Table */}
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                            Daftar Produk
                        </h3>
                    </div>
                    
                    {products.data.length === 0 ? (
                        <div className="text-center py-12">
                            <div className="text-6xl mb-4">📦</div>
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                                Belum Ada Produk
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300 mb-6">
                                Mulai tambahkan produk pertama Anda untuk mengelola inventory
                            </p>
                            <Link
                                href="/business/products/create"
                                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                            >
                                ➕ Tambah Produk Pertama
                            </Link>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                                <thead className="bg-gray-50 dark:bg-gray-700">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                            Produk
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                            Harga
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                            Stok
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                            Margin
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                            Penjualan
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                            Status
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                            Aksi
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                                    {products.data.map((product) => {
                                        const stockStatus = getStockStatus(product);
                                        const profitMargin = getProfitMargin(product);
                                        
                                        return (
                                            <tr key={product.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div>
                                                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                                                            {product.name}
                                                        </div>
                                                        <div className="text-sm text-gray-500 dark:text-gray-400">
                                                            {product.category}
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="text-sm text-gray-900 dark:text-white">
                                                        <div>{formatCurrency(product.selling_price)}</div>
                                                        <div className="text-xs text-gray-500">
                                                            HPP: {formatCurrency(product.cost_price)}
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="text-sm">
                                                        <div className="text-gray-900 dark:text-white font-medium">
                                                            {product.stock_quantity} unit
                                                        </div>
                                                        <div className="text-xs text-gray-500">
                                                            Min: {product.minimum_stock}
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                                        profitMargin >= 30 ? 'bg-green-100 text-green-800' :
                                                        profitMargin >= 20 ? 'bg-yellow-100 text-yellow-800' :
                                                        'bg-red-100 text-red-800'
                                                    }`}>
                                                        {profitMargin.toFixed(1)}%
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="text-sm text-gray-900 dark:text-white">
                                                        {product.sales_count} terjual
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="flex items-center space-x-2">
                                                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${stockStatus.color}`}>
                                                            {stockStatus.icon} {stockStatus.label}
                                                        </span>
                                                        {!product.is_active && (
                                                            <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-800">
                                                                Nonaktif
                                                            </span>
                                                        )}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                    <div className="flex items-center space-x-2">
                                                        <Link
                                                            href={`/business/products/${product.id}`}
                                                            className="text-blue-600 hover:text-blue-900 dark:text-blue-400"
                                                        >
                                                            View
                                                        </Link>
                                                        <Link
                                                            href={`/business/products/${product.id}/edit`}
                                                            className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400"
                                                        >
                                                            Edit
                                                        </Link>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                {/* Tools Section */}
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                        🛠️ Tools Inventory Management
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Link
                            href="/business/hpp-calculator"
                            className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white p-4 rounded-lg hover:shadow-lg transition-all"
                        >
                            <div className="text-2xl mb-2">💰</div>
                            <h4 className="font-semibold">HPP Calculator</h4>
                            <p className="text-xs opacity-90">Analisis profitabilitas produk</p>
                        </Link>
                        <Link
                            href="/business/sales"
                            className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white p-4 rounded-lg hover:shadow-lg transition-all"
                        >
                            <div className="text-2xl mb-2">📊</div>
                            <h4 className="font-semibold">Rekap Penjualan</h4>
                            <p className="text-xs opacity-90">Monitor performa produk</p>
                        </Link>
                        <Link
                            href="/business/sales/create"
                            className="bg-gradient-to-r from-green-500 to-emerald-500 text-white p-4 rounded-lg hover:shadow-lg transition-all"
                        >
                            <div className="text-2xl mb-2">💵</div>
                            <h4 className="font-semibold">Catat Penjualan</h4>
                            <p className="text-xs opacity-90">Input transaksi baru</p>
                        </Link>
                    </div>
                </div>
            </div>
        </AppShell>
    );
}