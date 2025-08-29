import React from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';

interface DashboardData {
    user: {
        id: number;
        name: string;
        email: string;
        tokens: number;
        is_pro: boolean;
        pro_expires_at: string | null;
    };
    stats: {
        total_generations: number;
        total_products: number;
        total_sales: number;
        recent_generations: Array<{
            id: number;
            type: string;
            created_at: string;
        }>;
    };
    [key: string]: unknown;
}

export default function Dashboard() {
    const { user, stats } = usePage<DashboardData>().props;

    const aiTools = [
        {
            icon: '🎯',
            title: 'Landing Page Generator',
            description: 'Buat landing page yang converting tinggi',
            href: '/ai-tools/landing-page',
            color: 'bg-blue-500'
        },
        {
            icon: '🎬',
            title: 'VEO 3 Prompter',
            description: 'Generator script video marketing',
            href: '/ai-tools/veo3-prompt',
            color: 'bg-purple-500'
        },
        {
            icon: '💬',
            title: 'WA Testimonial Generator',
            description: 'Buat testimoni WhatsApp authentic',
            href: '/ai-tools/wa-testimonial',
            color: 'bg-green-500'
        },
        {
            icon: '🤝',
            title: 'Affiliate Script Generator',
            description: 'Script marketing untuk affiliate',
            href: '/ai-tools/affiliate-script',
            color: 'bg-orange-500'
        },
        {
            icon: '🖼️',
            title: 'Ads Image Generator',
            description: 'Prompt untuk gambar iklan AI',
            href: '/ai-tools/ads-image',
            color: 'bg-pink-500'
        },
    ];

    const businessTools = [
        {
            icon: '💰',
            title: 'Kalkulator HPP',
            description: 'Hitung harga pokok penjualan',
            href: '/business/hpp-calculator',
            color: 'bg-emerald-500'
        },
        {
            icon: '📊',
            title: 'Rekap Penjualan',
            description: 'Laporan penjualan lengkap',
            href: '/business/sales',
            color: 'bg-indigo-500'
        },
        {
            icon: '📦',
            title: 'Manajemen Stok',
            description: 'Kelola inventory produk',
            href: '/business/products',
            color: 'bg-cyan-500'
        },
        {
            icon: '📍',
            title: 'Peta Cuan Lokasi',
            description: 'Analisis potensi lokasi bisnis',
            href: '/business/location-analysis',
            color: 'bg-amber-500'
        },
    ];

    const getTypeLabel = (type: string) => {
        const labels: { [key: string]: string } = {
            'landing_page': 'Landing Page',
            'veo3_prompt': 'VEO 3 Script',
            'wa_testimonial': 'WA Testimonial',
            'affiliate_script': 'Affiliate Script',
            'ads_image': 'Ads Image',
            'hpp_calculation': 'HPP Calculator',
            'sales_report': 'Sales Report',
        };
        return labels[type] || type;
    };

    return (
        <AppShell>
            <Head title="Dashboard - AI Marketing Tools" />
            
            <div className="space-y-8">
                {/* Welcome Section */}
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
                    <h1 className="text-3xl font-bold mb-2">
                        Selamat datang, {user.name}! 👋
                    </h1>
                    <p className="text-blue-100 text-lg mb-4">
                        Siap mengembangkan bisnis Anda dengan AI Marketing Tools?
                    </p>
                    
                    {/* Token Status */}
                    <div className="bg-white/10 backdrop-blur rounded-lg p-4 inline-block">
                        {user.is_pro ? (
                            <div className="flex items-center space-x-2">
                                <span className="text-2xl">💎</span>
                                <div>
                                    <div className="font-semibold">Pro Member</div>
                                    <div className="text-sm text-blue-100">
                                        Unlimited tokens • Expired: {user.pro_expires_at ? new Date(user.pro_expires_at).toLocaleDateString('id-ID') : '-'}
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="flex items-center space-x-2">
                                <span className="text-2xl">🎁</span>
                                <div>
                                    <div className="font-semibold">{user.tokens} Token Tersisa</div>
                                    <div className="text-sm text-blue-100">
                                        {user.tokens > 0 ? 'Gunakan untuk fitur AI premium' : 'Upgrade ke Pro untuk unlimited access'}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {!user.is_pro && user.tokens <= 2 && (
                        <div className="mt-4">
                            <Link
                                href="/subscription/upgrade"
                                className="bg-yellow-400 hover:bg-yellow-500 text-yellow-900 px-6 py-3 rounded-lg font-semibold transition-colors"
                            >
                                🚀 Upgrade ke Pro Sekarang
                            </Link>
                        </div>
                    )}
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">AI Generations</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                    {stats.total_generations}
                                </p>
                            </div>
                            <div className="text-3xl">🤖</div>
                        </div>
                    </div>
                    
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Total Produk</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                    {stats.total_products}
                                </p>
                            </div>
                            <div className="text-3xl">📦</div>
                        </div>
                    </div>
                    
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Total Penjualan</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                    {stats.total_sales}
                                </p>
                            </div>
                            <div className="text-3xl">💰</div>
                        </div>
                    </div>
                </div>

                {/* AI Marketing Tools */}
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                        🤖 AI Marketing Tools
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {aiTools.map((tool, index) => (
                            <Link
                                key={index}
                                href={tool.href}
                                className="group bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                            >
                                <div className={`${tool.color} w-12 h-12 rounded-lg flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform`}>
                                    {tool.icon}
                                </div>
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                                    {tool.title}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 text-sm">
                                    {tool.description}
                                </p>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Business Management Tools */}
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                        📈 Business Management
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {businessTools.map((tool, index) => (
                            <Link
                                key={index}
                                href={tool.href}
                                className="group bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                            >
                                <div className={`${tool.color} w-12 h-12 rounded-lg flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform`}>
                                    {tool.icon}
                                </div>
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                                    {tool.title}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 text-sm">
                                    {tool.description}
                                </p>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Recent Activity */}
                {stats.recent_generations && stats.recent_generations.length > 0 && (
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                            📋 Aktivitas Terbaru
                        </h2>
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
                            <div className="divide-y divide-gray-200 dark:divide-gray-700">
                                {stats.recent_generations.slice(0, 5).map((generation) => (
                                    <div key={generation.id} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="font-medium text-gray-900 dark:text-white">
                                                    {getTypeLabel(generation.type)}
                                                </p>
                                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                                    {new Date(generation.created_at).toLocaleDateString('id-ID', {
                                                        day: 'numeric',
                                                        month: 'long',
                                                        year: 'numeric',
                                                        hour: '2-digit',
                                                        minute: '2-digit'
                                                    })}
                                                </p>
                                            </div>
                                            <div className="text-green-500 text-sm font-medium">
                                                ✅ Completed
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </AppShell>
    );
}