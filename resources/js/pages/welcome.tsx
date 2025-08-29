import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;

    const features = [
        {
            icon: '🎯',
            title: 'Landing Page Generator',
            description: 'Buat landing page yang menarik secara otomatis dari deskripsi produk Anda'
        },
        {
            icon: '🎬',
            title: 'VEO 3 Prompter',
            description: 'Generator script untuk video marketing dan konten yang engaging'
        },
        {
            icon: '💬',
            title: 'WA Testimonial Generator',
            description: 'Buat testimoni WhatsApp yang authentic dan convincing'
        },
        {
            icon: '🤝',
            title: 'Affiliate Script Generator',
            description: 'Script marketing untuk affiliate dan partnership yang efektif'
        },
        {
            icon: '🖼️',
            title: 'Ads Image Generator',
            description: 'Prompt untuk gambar iklan yang eye-catching menggunakan AI'
        },
        {
            icon: '💰',
            title: 'Kalkulator HPP Otomatis',
            description: 'Hitung harga pokok penjualan dan margin keuntungan secara akurat'
        },
        {
            icon: '📊',
            title: 'Rekap Penjualan',
            description: 'Laporan penjualan detail dengan insights dan rekomendasi bisnis'
        },
        {
            icon: '📦',
            title: 'Manajemen Stok',
            description: 'Kelola inventory dan monitor stok produk dengan mudah'
        },
        {
            icon: '📍',
            title: 'Peta Cuan Lokasi',
            description: 'Analisis potensi lokasi terbaik untuk ekspansi bisnis offline'
        }
    ];

    return (
        <>
            <Head title="AI Marketing Tools - UMKM Digital Assistant">
                <meta name="description" content="Platform AI untuk UMKM: Landing Page Generator, Video Script, Testimonial WhatsApp, Affiliate Marketing, dan Business Management Tools" />
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600,700" rel="stylesheet" />
            </Head>
            
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
                {/* Navigation */}
                <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200 dark:bg-gray-900/80 dark:border-gray-700">
                    <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between items-center h-16">
                            <div className="flex items-center space-x-2">
                                <div className="text-2xl">🚀</div>
                                <span className="text-xl font-bold text-gray-900 dark:text-white">AI Marketing Tools</span>
                            </div>
                            <div className="flex items-center space-x-4">
                                {auth.user ? (
                                    <Link
                                        href={route('dashboard')}
                                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                                    >
                                        Dashboard
                                    </Link>
                                ) : (
                                    <>
                                        <Link
                                            href={route('login')}
                                            className="text-gray-700 hover:text-gray-900 px-4 py-2 font-medium transition-colors dark:text-gray-300 dark:hover:text-white"
                                        >
                                            Login
                                        </Link>
                                        <Link
                                            href={route('register')}
                                            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                                        >
                                            Mulai Gratis
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </nav>
                </header>

                {/* Hero Section */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                    <div className="text-center">
                        <div className="flex justify-center mb-6">
                            <span className="text-6xl">🤖</span>
                        </div>
                        <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                            AI Marketing Tools
                            <span className="block text-blue-600">untuk UMKM</span>
                        </h1>
                        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                            Platform lengkap berbasis AI untuk membantu UMKM dalam pembuatan konten marketing, 
                            manajemen bisnis, dan pengembangan strategi penjualan. 
                            <strong className="text-blue-600"> Dapatkan 5 token gratis!</strong>
                        </p>
                        
                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                            {!auth.user && (
                                <>
                                    <Link
                                        href={route('register')}
                                        className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
                                    >
                                        🎉 Mulai Gratis (5 Token)
                                    </Link>
                                    <Link
                                        href={route('login')}
                                        className="bg-white hover:bg-gray-50 text-gray-900 px-8 py-4 rounded-xl font-semibold text-lg border border-gray-300 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl dark:bg-gray-800 dark:text-white dark:border-gray-600 dark:hover:bg-gray-700"
                                    >
                                        Login
                                    </Link>
                                </>
                            )}
                            {auth.user && (
                                <Link
                                    href={route('dashboard')}
                                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
                                >
                                    Masuk ke Dashboard
                                </Link>
                            )}
                        </div>

                        {/* Token Info */}
                        <div className="bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl p-6 max-w-2xl mx-auto">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                                🎁 Promo Launching!
                            </h3>
                            <p className="text-gray-700 dark:text-gray-300">
                                Dapatkan <strong>5 token gratis</strong> untuk mencoba semua fitur AI. 
                                Upgrade ke Pro untuk unlimited access dengan harga mulai <strong>Rp 99.000/bulan</strong>
                            </p>
                        </div>
                    </div>
                </section>

                {/* Features Grid */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 bg-white/50 dark:bg-gray-800/50 rounded-3xl mx-4 mb-20">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                            Fitur Lengkap untuk UMKM
                        </h2>
                        <p className="text-xl text-gray-600 dark:text-gray-300">
                            9 tools powerful untuk mengembangkan bisnis Anda
                        </p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {features.map((feature, index) => (
                            <div 
                                key={index}
                                className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700"
                            >
                                <div className="text-4xl mb-4">{feature.icon}</div>
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Screenshots/Demo Section */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                            Interface yang User-Friendly
                        </h2>
                        <p className="text-xl text-gray-600 dark:text-gray-300">
                            Desain bersih dan intuitif untuk kemudahan penggunaan
                        </p>
                    </div>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-8 text-white">
                                <h3 className="text-2xl font-bold mb-4">🎯 Landing Page Generator</h3>
                                <div className="bg-white/10 rounded-lg p-4 backdrop-blur">
                                    <p className="text-sm opacity-90">Input: Nama Produk, Target Audience, Key Benefits</p>
                                    <p className="text-sm opacity-90 mt-2">Output: Landing page HTML lengkap dengan CTA</p>
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className="bg-gradient-to-br from-green-500 to-teal-600 rounded-2xl p-8 text-white">
                                <h3 className="text-2xl font-bold mb-4">📊 Business Analytics</h3>
                                <div className="bg-white/10 rounded-lg p-4 backdrop-blur">
                                    <p className="text-sm opacity-90">• Rekap penjualan otomatis</p>
                                    <p className="text-sm opacity-90">• Analisis margin keuntungan</p>
                                    <p className="text-sm opacity-90">• Monitor stok real-time</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Pricing Section */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                            Harga Terjangkau untuk UMKM
                        </h2>
                        <p className="text-xl text-gray-600 dark:text-gray-300">
                            Mulai gratis, upgrade sesuai kebutuhan
                        </p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Free Trial */}
                        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700">
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">🎁 Trial</h3>
                            <div className="text-4xl font-bold text-blue-600 mb-4">Gratis</div>
                            <ul className="text-gray-600 dark:text-gray-300 space-y-3 mb-8">
                                <li>✅ 5 token gratis</li>
                                <li>✅ Akses semua fitur AI</li>
                                <li>✅ Basic analytics</li>
                                <li>✅ Email support</li>
                            </ul>
                            {!auth.user && (
                                <Link
                                    href={route('register')}
                                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-semibold transition-colors text-center block"
                                >
                                    Daftar Gratis
                                </Link>
                            )}
                        </div>

                        {/* Monthly Pro */}
                        <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-8 rounded-2xl shadow-xl text-white transform scale-105">
                            <div className="bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-semibold w-fit mb-4">
                                🔥 Most Popular
                            </div>
                            <h3 className="text-2xl font-bold mb-4">💎 Pro Monthly</h3>
                            <div className="text-4xl font-bold mb-4">Rp 99K<span className="text-lg">/bulan</span></div>
                            <ul className="space-y-3 mb-8 text-blue-100">
                                <li>✅ Unlimited tokens</li>
                                <li>✅ Priority AI processing</li>
                                <li>✅ Advanced analytics</li>
                                <li>✅ Export reports</li>
                                <li>✅ WhatsApp support</li>
                            </ul>
                            <button className="w-full bg-white text-blue-600 py-3 px-6 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                                Upgrade ke Pro
                            </button>
                        </div>

                        {/* Yearly Pro */}
                        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700">
                            <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold w-fit mb-4">
                                💰 Hemat 20%
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">🏆 Pro Yearly</h3>
                            <div className="text-4xl font-bold text-green-600 mb-4">Rp 950K<span className="text-lg">/tahun</span></div>
                            <ul className="text-gray-600 dark:text-gray-300 space-y-3 mb-8">
                                <li>✅ Semua fitur Pro Monthly</li>
                                <li>✅ Hemat Rp 238K per tahun</li>
                                <li>✅ Priority customer success</li>
                                <li>✅ Beta features access</li>
                                <li>✅ Business consultation</li>
                            </ul>
                            <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-lg font-semibold transition-colors">
                                Hemat 20%
                            </button>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="bg-gray-900 text-white py-12">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between items-center">
                            <div className="flex items-center space-x-2">
                                <span className="text-2xl">🚀</span>
                                <span className="text-xl font-bold">AI Marketing Tools</span>
                            </div>
                            <div className="text-gray-400 text-sm">
                                Built with ❤️ for Indonesian UMKM
                            </div>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}