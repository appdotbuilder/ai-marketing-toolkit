import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';

interface LocationData {
    name: string;
    score: number;
    factors: string[];
    estimated_revenue: string;
}

interface Props {
    analysis_data: {
        recommended_locations: LocationData[];
        analysis_factors: {
            demographic: string;
            competition: string;
            accessibility: string;
            cost_structure: string;
        };
    };
    [key: string]: unknown;
}

export default function LocationAnalysis({ analysis_data }: Props) {
    const getScoreColor = (score: number) => {
        if (score >= 90) return 'bg-green-500';
        if (score >= 80) return 'bg-blue-500';
        if (score >= 70) return 'bg-yellow-500';
        return 'bg-red-500';
    };

    const getScoreTextColor = (score: number) => {
        if (score >= 90) return 'text-green-600';
        if (score >= 80) return 'text-blue-600';
        if (score >= 70) return 'text-yellow-600';
        return 'text-red-600';
    };

    return (
        <AppShell>
            <Head title="Peta Cuan Lokasi - AI Marketing Tools" />
            
            <div className="max-w-7xl mx-auto space-y-8">
                {/* Header */}
                <div className="text-center">
                    <div className="text-6xl mb-4">📍</div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        Analisis Peta Cuan Lokasi
                    </h1>
                    <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                        Rekomendasi lokasi terbaik untuk ekspansi bisnis offline berdasarkan 
                        analisis demographic, competition, dan potensi revenue
                    </p>
                </div>

                {/* Analysis Factors */}
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                        🔍 Faktor Analisis
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg">
                            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">👥 Demografis</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-300">
                                {analysis_data.analysis_factors.demographic}
                            </p>
                        </div>
                        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg">
                            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">🏢 Kompetisi</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-300">
                                {analysis_data.analysis_factors.competition}
                            </p>
                        </div>
                        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg">
                            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">🚌 Aksesibilitas</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-300">
                                {analysis_data.analysis_factors.accessibility}
                            </p>
                        </div>
                        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg">
                            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">💰 Struktur Biaya</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-300">
                                {analysis_data.analysis_factors.cost_structure}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Recommended Locations */}
                <div className="space-y-6">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white text-center">
                        🎯 Lokasi Terbaik Untuk Bisnis Anda
                    </h3>
                    
                    {analysis_data.recommended_locations.map((location, index) => (
                        <div key={index} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
                            <div className="p-6">
                                <div className="flex items-start justify-between mb-4">
                                    <div className="flex-1">
                                        <div className="flex items-center space-x-3 mb-2">
                                            <span className="text-2xl">
                                                {index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}
                                            </span>
                                            <h4 className="text-xl font-bold text-gray-900 dark:text-white">
                                                {location.name}
                                            </h4>
                                        </div>
                                        <div className="flex items-center space-x-4 mb-4">
                                            <div className="flex items-center space-x-2">
                                                <span className="text-sm text-gray-600 dark:text-gray-400">Score:</span>
                                                <div className={`px-3 py-1 rounded-full text-white font-bold ${getScoreColor(location.score)}`}>
                                                    {location.score}/100
                                                </div>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <span className="text-sm text-gray-600 dark:text-gray-400">Estimasi Revenue:</span>
                                                <span className={`font-bold ${getScoreTextColor(location.score)}`}>
                                                    {location.estimated_revenue}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Factors */}
                                <div>
                                    <h5 className="font-semibold text-gray-900 dark:text-white mb-3">
                                        ⭐ Keunggulan Lokasi:
                                    </h5>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                                        {location.factors.map((factor, factorIndex) => (
                                            <div key={factorIndex} className="flex items-center space-x-2">
                                                <span className="text-green-500">✅</span>
                                                <span className="text-sm text-gray-600 dark:text-gray-300">
                                                    {factor}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Score Bar */}
                                <div className="mt-4">
                                    <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-1">
                                        <span>Suitability Score</span>
                                        <span>{location.score}%</span>
                                    </div>
                                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                        <div 
                                            className={`h-2 rounded-full ${getScoreColor(location.score)}`}
                                            style={{ width: `${location.score}%` }}
                                        ></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Action Steps */}
                <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                        📋 Langkah Selanjutnya
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Survey Lapangan:</h4>
                            <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                                <li>• Kunjungi lokasi pada berbagai waktu</li>
                                <li>• Observasi foot traffic dan customer behavior</li>
                                <li>• Survey harga sewa dan biaya operasional</li>
                                <li>• Analisis kompetitor di sekitar lokasi</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Business Planning:</h4>
                            <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                                <li>• Buat proyeksi keuangan detail</li>
                                <li>• Hitung ROI dan break-even point</li>
                                <li>• Siapkan strategi marketing lokal</li>
                                <li>• Pertimbangkan timing pembukaan</li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Additional Tools */}
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                        🛠️ Tools Pendukung Ekspansi
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Link
                            href="/business/hpp-calculator"
                            className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white p-4 rounded-lg hover:shadow-lg transition-all"
                        >
                            <div className="text-2xl mb-2">💰</div>
                            <h4 className="font-semibold">HPP Calculator</h4>
                            <p className="text-xs opacity-90">Hitung profitabilitas per lokasi</p>
                        </Link>
                        <Link
                            href="/ai-tools/landing-page"
                            className="bg-gradient-to-r from-blue-500 to-purple-500 text-white p-4 rounded-lg hover:shadow-lg transition-all"
                        >
                            <div className="text-2xl mb-2">🎯</div>
                            <h4 className="font-semibold">Landing Page</h4>
                            <p className="text-xs opacity-90">Buat promosi grand opening</p>
                        </Link>
                        <Link
                            href="/ai-tools/ads-image"
                            className="bg-gradient-to-r from-pink-500 to-red-500 text-white p-4 rounded-lg hover:shadow-lg transition-all"
                        >
                            <div className="text-2xl mb-2">🖼️</div>
                            <h4 className="font-semibold">Ads Image</h4>
                            <p className="text-xs opacity-90">Design iklan lokasi baru</p>
                        </Link>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-center space-x-4">
                    <Link
                        href="/business/location-analysis"
                        className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
                    >
                        🔄 Analisis Ulang
                    </Link>
                    <Link
                        href="/dashboard"
                        className="bg-gray-600 hover:bg-gray-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
                    >
                        🏠 Back to Dashboard
                    </Link>
                </div>
            </div>
        </AppShell>
    );
}