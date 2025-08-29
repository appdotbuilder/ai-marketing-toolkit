import React, { useState } from 'react';
import { Head, router, usePage } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';

interface FormData {
    product_name: string;
    product_description: string;
    target_audience: string;
    key_benefits: string[];
}

interface PageData {
    user: {
        tokens: number;
        is_pro: boolean;
    };
    [key: string]: unknown;
}

export default function LandingPageForm() {
    const { user } = usePage<PageData>().props;
    const [formData, setFormData] = useState<FormData>({
        product_name: '',
        product_description: '',
        target_audience: '',
        key_benefits: ['']
    });
    const [isLoading, setIsLoading] = useState(false);

    const handleBenefitChange = (index: number, value: string) => {
        const newBenefits = [...formData.key_benefits];
        newBenefits[index] = value;
        setFormData({ ...formData, key_benefits: newBenefits });
    };

    const addBenefit = () => {
        setFormData({
            ...formData,
            key_benefits: [...formData.key_benefits, '']
        });
    };

    const removeBenefit = (index: number) => {
        const newBenefits = formData.key_benefits.filter((_, i) => i !== index);
        setFormData({ ...formData, key_benefits: newBenefits });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!user.is_pro && user.tokens <= 0) {
            alert('Tokens habis! Upgrade ke Pro untuk melanjutkan.');
            return;
        }

        setIsLoading(true);
        
        const filteredBenefits = formData.key_benefits.filter(benefit => benefit.trim() !== '');
        
        router.post('/ai-tools', {
            ...formData,
            key_benefits: filteredBenefits,
            type: 'landing_page'
        }, {
            onFinish: () => setIsLoading(false),
            onError: () => setIsLoading(false)
        });
    };

    return (
        <AppShell>
            <Head title="Landing Page Generator - AI Marketing Tools" />
            
            <div className="max-w-4xl mx-auto space-y-8">
                {/* Header */}
                <div className="text-center">
                    <div className="text-6xl mb-4">🎯</div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        Landing Page Generator
                    </h1>
                    <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                        Buat landing page yang converting tinggi dengan AI. Masukkan informasi produk Anda 
                        dan dapatkan template landing page yang siap pakai.
                    </p>
                    
                    {/* Token Status */}
                    <div className="mt-6 inline-block bg-blue-50 dark:bg-blue-900/20 px-4 py-2 rounded-lg">
                        {user.is_pro ? (
                            <span className="text-blue-600 dark:text-blue-400 font-medium">
                                💎 Pro Member - Unlimited tokens
                            </span>
                        ) : (
                            <span className="text-blue-600 dark:text-blue-400 font-medium">
                                🎁 {user.tokens} token tersisa
                            </span>
                        )}
                    </div>
                </div>

                {/* Form */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Product Name */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Nama Produk/Layanan *
                            </label>
                            <input
                                type="text"
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                placeholder="Contoh: Kursus Digital Marketing Online"
                                value={formData.product_name}
                                onChange={(e) => setFormData({ ...formData, product_name: e.target.value })}
                            />
                        </div>

                        {/* Product Description */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Deskripsi Produk/Layanan *
                            </label>
                            <textarea
                                required
                                rows={4}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                placeholder="Jelaskan produk/layanan Anda secara detail. Apa yang ditawarkan dan bagaimana cara kerjanya?"
                                value={formData.product_description}
                                onChange={(e) => setFormData({ ...formData, product_description: e.target.value })}
                            />
                        </div>

                        {/* Target Audience */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Target Audience *
                            </label>
                            <input
                                type="text"
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                placeholder="Contoh: Pemilik UMKM yang ingin meningkatkan penjualan online"
                                value={formData.target_audience}
                                onChange={(e) => setFormData({ ...formData, target_audience: e.target.value })}
                            />
                        </div>

                        {/* Key Benefits */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Key Benefits/Manfaat Utama *
                            </label>
                            <div className="space-y-3">
                                {formData.key_benefits.map((benefit, index) => (
                                    <div key={index} className="flex space-x-2">
                                        <input
                                            type="text"
                                            required
                                            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                            placeholder={`Benefit ${index + 1}: Contoh - Meningkatkan penjualan hingga 300%`}
                                            value={benefit}
                                            onChange={(e) => handleBenefitChange(index, e.target.value)}
                                        />
                                        {formData.key_benefits.length > 1 && (
                                            <button
                                                type="button"
                                                onClick={() => removeBenefit(index)}
                                                className="px-3 py-3 text-red-500 hover:text-red-700 transition-colors"
                                            >
                                                ✕
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>
                            <button
                                type="button"
                                onClick={addBenefit}
                                className="mt-3 text-blue-600 hover:text-blue-700 font-medium transition-colors"
                            >
                                + Tambah Benefit
                            </button>
                        </div>

                        {/* Submit Button */}
                        <div className="flex justify-center pt-6">
                            <Button
                                type="submit"
                                disabled={isLoading || (!user.is_pro && user.tokens <= 0)}
                                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold text-lg min-w-[200px] disabled:opacity-50"
                            >
                                {isLoading ? (
                                    <div className="flex items-center space-x-2">
                                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                                        <span>Generating...</span>
                                    </div>
                                ) : (
                                    <>🚀 Generate Landing Page</>
                                )}
                            </Button>
                        </div>
                        
                        {!user.is_pro && user.tokens <= 0 && (
                            <p className="text-center text-red-500 text-sm">
                                Token habis! <a href="/subscription/upgrade" className="underline">Upgrade ke Pro</a> untuk melanjutkan.
                            </p>
                        )}
                    </form>
                </div>

                {/* Tips Section */}
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                        💡 Tips untuk Landing Page yang Efektif
                    </h3>
                    <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                        <li>• <strong>Nama produk yang jelas:</strong> Gunakan nama yang mudah dipahami target audience</li>
                        <li>• <strong>Deskripsi yang compelling:</strong> Fokus pada masalah yang dipecahkan produk Anda</li>
                        <li>• <strong>Target audience yang spesifik:</strong> Semakin spesifik, semakin personal landing page yang dihasilkan</li>
                        <li>• <strong>Benefits yang terukur:</strong> Gunakan angka dan hasil konkret jika memungkinkan</li>
                    </ul>
                </div>
            </div>
        </AppShell>
    );
}