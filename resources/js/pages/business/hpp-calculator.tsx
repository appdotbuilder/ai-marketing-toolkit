import React from 'react';
import { Head } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';

interface HppData {
    product_name: string;
    cost_price: number;
    selling_price: number;
    total_sales: number;
    total_cost: number;
    profit: number;
    profit_margin: number;
    units_sold: number;
}

interface Props {
    hpp_data: HppData[];
    summary: {
        total_products: number;
        total_revenue: number;
        total_cost: number;
        total_profit: number;
        average_margin: number;
    };
    [key: string]: unknown;
}

export default function HppCalculator({ hpp_data, summary }: Props) {
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(amount);
    };

    const getMarginColor = (margin: number) => {
        if (margin >= 30) return 'text-green-600 bg-green-100';
        if (margin >= 20) return 'text-yellow-600 bg-yellow-100';
        return 'text-red-600 bg-red-100';
    };

    return (
        <AppShell>
            <Head title="Kalkulator HPP Otomatis - AI Marketing Tools" />
            
            <div className="max-w-7xl mx-auto space-y-8">
                {/* Header */}
                <div className="text-center">
                    <div className="text-6xl mb-4">💰</div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        Analisis HPP & Profitabilitas
                    </h1>
                    <p className="text-lg text-gray-600 dark:text-gray-300">
                        Laporan lengkap harga pokok penjualan dan margin keuntungan semua produk Anda
                    </p>
                </div>

                {/* Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-blue-200">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Total Produk</p>
                                <p className="text-2xl font-bold text-blue-600">
                                    {summary.total_products}
                                </p>
                            </div>
                            <div className="text-3xl">📦</div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-green-200">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Total Revenue</p>
                                <p className="text-2xl font-bold text-green-600">
                                    {formatCurrency(summary.total_revenue)}
                                </p>
                            </div>
                            <div className="text-3xl">💚</div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-orange-200">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Total Cost</p>
                                <p className="text-2xl font-bold text-orange-600">
                                    {formatCurrency(summary.total_cost)}
                                </p>
                            </div>
                            <div className="text-3xl">💸</div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-purple-200">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Net Profit</p>
                                <p className="text-2xl font-bold text-purple-600">
                                    {formatCurrency(summary.total_profit)}
                                </p>
                            </div>
                            <div className="text-3xl">💎</div>
                        </div>
                    </div>
                </div>

                {/* Average Margin */}
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl p-6">
                    <div className="text-center">
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                            Rata-rata Margin Keuntungan
                        </h3>
                        <div className={`inline-block px-6 py-3 rounded-lg text-2xl font-bold ${getMarginColor(summary.average_margin)}`}>
                            {summary.average_margin.toFixed(1)}%
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
                            {summary.average_margin >= 30 ? '🎉 Margin sangat sehat!' : 
                             summary.average_margin >= 20 ? '👍 Margin cukup baik' : 
                             '⚠️ Perlu optimisasi pricing'}
                        </p>
                    </div>
                </div>

                {/* Detailed Product Analysis */}
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
                    <div className="bg-gray-50 dark:bg-gray-700 px-6 py-4 border-b border-gray-200 dark:border-gray-600">
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                            📊 Analisis Detail Per Produk
                        </h3>
                    </div>
                    
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                            <thead className="bg-gray-50 dark:bg-gray-700">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                        Produk
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                        HPP
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                        Harga Jual
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                        Unit Terjual
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                        Revenue
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                        Profit
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                        Margin
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                                {hpp_data.map((product, index) => (
                                    <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-gray-900 dark:text-white">
                                                {product.product_name}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900 dark:text-white">
                                                {formatCurrency(product.cost_price)}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900 dark:text-white">
                                                {formatCurrency(product.selling_price)}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900 dark:text-white">
                                                {product.units_sold} unit
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-green-600">
                                                {formatCurrency(product.total_sales)}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className={`text-sm font-medium ${product.profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                                {formatCurrency(product.profit)}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getMarginColor(product.profit_margin)}`}>
                                                {product.profit_margin.toFixed(1)}%
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Recommendations */}
                <div className="bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                        💡 Rekomendasi Optimisasi
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Strategi Pricing:</h4>
                            <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                                <li>• Target margin minimal 20% untuk sustainability</li>
                                <li>• Review harga produk dengan margin &lt; 15%</li>
                                <li>• Pertimbangkan bundling untuk meningkatkan value</li>
                                <li>• Monitor competitor pricing secara berkala</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Optimisasi Cost:</h4>
                            <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                                <li>• Negosiasi dengan supplier untuk harga lebih baik</li>
                                <li>• Pertimbangkan pembelian dalam jumlah besar</li>
                                <li>• Evaluasi efisiensi operasional</li>
                                <li>• Fokus pada produk dengan margin tertinggi</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </AppShell>
    );
}