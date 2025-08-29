import React, { useState } from 'react';
import { Head, router, usePage } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';

interface FormData {
    product_name: string;
    customer_name: string;
    satisfaction_level: string;
    key_points: string[];
}

interface PageData {
    user: {
        tokens: number;
        is_pro: boolean;
    };
    [key: string]: unknown;
}

export default function WaTestimonialForm() {
    const { user } = usePage<PageData>().props;
    const [formData, setFormData] = useState<FormData>({
        product_name: '',
        customer_name: '',
        satisfaction_level: 'great',
        key_points: ['']
    });
    const [isLoading, setIsLoading] = useState(false);

    const satisfactionLevels = [
        { value: 'good', label: 'Good - Puas 👍', emoji: '👍' },
        { value: 'great', label: 'Great - Sangat Puas 😊', emoji: '😊' },
        { value: 'excellent', label: 'Excellent - Luar Biasa ⭐', emoji: '⭐' },
        { value: 'amazing', label: 'Amazing - Mind-blowing 🤩', emoji: '🤩' },
    ];

    const handleKeyPointChange = (index: number, value: string) => {
        const newKeyPoints = [...formData.key_points];
        newKeyPoints[index] = value;
        setFormData({ ...formData, key_points: newKeyPoints });
    };

    const addKeyPoint = () => {
        setFormData({
            ...formData,
            key_points: [...formData.key_points, '']
        });
    };

    const removeKeyPoint = (index: number) => {
        const newKeyPoints = formData.key_points.filter((_, i) => i !== index);
        setFormData({ ...formData, key_points: newKeyPoints });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!user.is_pro && user.tokens <= 0) {
            alert('Tokens habis! Upgrade ke Pro untuk melanjutkan.');
            return;
        }

        setIsLoading(true);
        
        const filteredKeyPoints = formData.key_points.filter(point => point.trim() !== '');
        
        router.post('/ai-tools', {
            ...formData,
            key_points: filteredKeyPoints,
            type: 'wa_testimonial'
        }, {
            onFinish: () => setIsLoading(false),
            onError: () => setIsLoading(false)
        });
    };

    return (
        <AppShell>
            <Head title="WA Testimonial Generator - AI Marketing Tools" />
            
            <div className="max-w-4xl mx-auto space-y-8">
                {/* Header */}
                <div className="text-center">
                    <div className="text-6xl mb-4">💬</div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        WhatsApp Testimonial Generator
                    </h1>
                    <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                        Buat testimoni WhatsApp yang authentic dan convincing. Perfect untuk social proof 
                        di media sosial dan marketing materials Anda.
                    </p>
                    
                    {/* Token Status */}
                    <div className="mt-6 inline-block bg-green-50 dark:bg-green-900/20 px-4 py-2 rounded-lg">
                        {user.is_pro ? (
                            <span className="text-green-600 dark:text-green-400 font-medium">
                                💎 Pro Member - Unlimited tokens
                            </span>
                        ) : (
                            <span className="text-green-600 dark:text-green-400 font-medium">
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
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                placeholder="Contoh: Serum Wajah Anti-Aging Premium"
                                value={formData.product_name}
                                onChange={(e) => setFormData({ ...formData, product_name: e.target.value })}
                            />
                        </div>

                        {/* Customer Name */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Nama Customer *
                            </label>
                            <input
                                type="text"
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                placeholder="Contoh: Sari (nama akan digunakan dalam testimoni)"
                                value={formData.customer_name}
                                onChange={(e) => setFormData({ ...formData, customer_name: e.target.value })}
                            />
                        </div>

                        {/* Satisfaction Level */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Tingkat Kepuasan *
                            </label>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {satisfactionLevels.map((level) => (
                                    <label
                                        key={level.value}
                                        className={`flex items-center space-x-3 p-4 rounded-lg border cursor-pointer transition-all ${
                                            formData.satisfaction_level === level.value
                                                ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                                                : 'border-gray-300 hover:border-green-300 dark:border-gray-600'
                                        }`}
                                    >
                                        <input
                                            type="radio"
                                            name="satisfaction_level"
                                            value={level.value}
                                            checked={formData.satisfaction_level === level.value}
                                            onChange={(e) => setFormData({ ...formData, satisfaction_level: e.target.value })}
                                            className="sr-only"
                                        />
                                        <div className="text-2xl">{level.emoji}</div>
                                        <span className="text-gray-900 dark:text-white font-medium">
                                            {level.label}
                                        </span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Key Points */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Poin-Poin Positif *
                            </label>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                                Masukkan hal-hal positif yang ingin disampaikan dalam testimoni
                            </p>
                            <div className="space-y-3">
                                {formData.key_points.map((point, index) => (
                                    <div key={index} className="flex space-x-2">
                                        <input
                                            type="text"
                                            required
                                            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                            placeholder={`Poin ${index + 1}: Contoh - Hasil terlihat dalam 2 minggu`}
                                            value={point}
                                            onChange={(e) => handleKeyPointChange(index, e.target.value)}
                                        />
                                        {formData.key_points.length > 1 && (
                                            <button
                                                type="button"
                                                onClick={() => removeKeyPoint(index)}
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
                                onClick={addKeyPoint}
                                className="mt-3 text-green-600 hover:text-green-700 font-medium transition-colors"
                            >
                                + Tambah Poin
                            </button>
                        </div>

                        {/* Submit Button */}
                        <div className="flex justify-center pt-6">
                            <Button
                                type="submit"
                                disabled={isLoading || (!user.is_pro && user.tokens <= 0)}
                                className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold text-lg min-w-[200px] disabled:opacity-50"
                            >
                                {isLoading ? (
                                    <div className="flex items-center space-x-2">
                                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                                        <span>Generating...</span>
                                    </div>
                                ) : (
                                    <>💬 Generate Testimonial</>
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

                {/* Examples Section */}
                <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                        💡 Contoh Testimoni WhatsApp yang Efektif
                    </h3>
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-600">
                        <div className="flex items-start space-x-3">
                            <div className="text-green-500 text-xl">💬</div>
                            <div className="text-sm">
                                <p className="text-gray-800 dark:text-gray-200 mb-2">
                                    <strong>Sari:</strong> "Guys! Just tried Serum Anti-Aging Premium dan WOW 🤩
                                </p>
                                <p className="text-gray-800 dark:text-gray-200 mb-2">
                                    ✅ Hasil terlihat dalam 2 minggu<br/>
                                    ✅ Kulit jadi lebih kencang dan glowing<br/>
                                    ✅ Kemasan premium, worth every penny
                                </p>
                                <p className="text-gray-800 dark:text-gray-200">
                                    Honestly, saya amazed banget dengan hasilnya! Buat yang masih ragu-ragu, seriously this is worth it 💯"
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tips Section */}
                <div className="bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                        🎯 Tips Testimoni WhatsApp yang Powerful
                    </h3>
                    <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                        <li>• <strong>Gunakan bahasa natural:</strong> Campuran Indonesia-English seperti percakapan asli</li>
                        <li>• <strong>Include emojis:</strong> Membuat testimoni lebih engaging dan authentic</li>
                        <li>• <strong>Spesifik dengan hasil:</strong> Sebutkan waktu, persentase, atau hasil konkret</li>
                        <li>• <strong>Personal touch:</strong> Gunakan nama yang believable dan relatable</li>
                        <li>• <strong>Call to action:</strong> Ajak orang lain untuk mencoba atau tanya-tanya</li>
                    </ul>
                </div>
            </div>
        </AppShell>
    );
}