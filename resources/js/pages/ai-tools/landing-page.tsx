import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';

interface Props {
    generated_content: string;
    input_data: {
        product_name: string;
        product_description: string;
        target_audience: string;
        key_benefits: string[];
    };
    [key: string]: unknown;
}

export default function LandingPage({ generated_content, input_data }: Props) {
    const [copied, setCopied] = useState(false);

    const copyToClipboard = () => {
        navigator.clipboard.writeText(generated_content);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const downloadAsFile = () => {
        const element = document.createElement('a');
        const file = new Blob([generated_content], { type: 'text/plain' });
        element.href = URL.createObjectURL(file);
        element.download = `landing-page-${input_data.product_name.toLowerCase().replace(/\s+/g, '-')}.txt`;
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
    };

    return (
        <AppShell>
            <Head title={`Landing Page: ${input_data.product_name} - AI Marketing Tools`} />
            
            <div className="max-w-6xl mx-auto space-y-8">
                {/* Header */}
                <div className="text-center">
                    <div className="text-6xl mb-4">🎯</div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                        Landing Page Generated!
                    </h1>
                    <p className="text-lg text-gray-600 dark:text-gray-300">
                        Landing page untuk <strong>{input_data.product_name}</strong> berhasil dibuat
                    </p>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-center space-x-4">
                    <Button
                        onClick={copyToClipboard}
                        className="bg-blue-600 hover:bg-blue-700 text-white"
                    >
                        {copied ? '✅ Copied!' : '📋 Copy Content'}
                    </Button>
                    <Button
                        onClick={downloadAsFile}
                        variant="outline"
                        className="border-gray-300 text-gray-700 hover:bg-gray-50"
                    >
                        💾 Download File
                    </Button>
                    <Link
                        href="/ai-tools/landing-page"
                        className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                    >
                        🔄 Generate New
                    </Link>
                </div>

                {/* Input Summary */}
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                        📝 Input Summary
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                            <strong className="text-gray-900 dark:text-white">Produk:</strong>
                            <p className="text-gray-600 dark:text-gray-300">{input_data.product_name}</p>
                        </div>
                        <div>
                            <strong className="text-gray-900 dark:text-white">Target Audience:</strong>
                            <p className="text-gray-600 dark:text-gray-300">{input_data.target_audience}</p>
                        </div>
                        <div className="md:col-span-2">
                            <strong className="text-gray-900 dark:text-white">Key Benefits:</strong>
                            <ul className="text-gray-600 dark:text-gray-300 mt-1">
                                {input_data.key_benefits.map((benefit, index) => (
                                    <li key={index}>• {benefit}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Generated Content */}
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
                    <div className="bg-gray-50 dark:bg-gray-700 px-6 py-4 border-b border-gray-200 dark:border-gray-600">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                            🚀 Generated Landing Page Content
                        </h3>
                    </div>
                    <div className="p-6">
                        <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-6 font-mono text-sm overflow-x-auto">
                            <pre className="whitespace-pre-wrap text-gray-800 dark:text-gray-200">
                                {generated_content}
                            </pre>
                        </div>
                    </div>
                </div>

                {/* Next Steps */}
                <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                        🎯 Langkah Selanjutnya
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Implementasi:</h4>
                            <ul className="text-gray-600 dark:text-gray-300 space-y-1">
                                <li>• Copy content ke website builder Anda</li>
                                <li>• Sesuaikan design dengan brand</li>
                                <li>• Tambahkan gambar dan video</li>
                                <li>• Setup form dan payment gateway</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Optimisasi:</h4>
                            <ul className="text-gray-600 dark:text-gray-300 space-y-1">
                                <li>• A/B test different headlines</li>
                                <li>• Monitor conversion rate</li>
                                <li>• Collect customer feedback</li>
                                <li>• Update content regularly</li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Other Tools Suggestion */}
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                        🛠️ Tools Lainnya yang Berguna
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <Link
                            href="/ai-tools/ads-image"
                            className="bg-gradient-to-r from-pink-500 to-purple-500 text-white p-4 rounded-lg hover:shadow-lg transition-all"
                        >
                            <div className="text-2xl mb-2">🖼️</div>
                            <h4 className="font-semibold">Ads Image Generator</h4>
                            <p className="text-xs opacity-90">Buat prompt gambar iklan</p>
                        </Link>
                        <Link
                            href="/ai-tools/veo3-prompt"
                            className="bg-gradient-to-r from-purple-500 to-blue-500 text-white p-4 rounded-lg hover:shadow-lg transition-all"
                        >
                            <div className="text-2xl mb-2">🎬</div>
                            <h4 className="font-semibold">VEO 3 Prompter</h4>
                            <p className="text-xs opacity-90">Script untuk video marketing</p>
                        </Link>
                        <Link
                            href="/ai-tools/wa-testimonial"
                            className="bg-gradient-to-r from-green-500 to-teal-500 text-white p-4 rounded-lg hover:shadow-lg transition-all"
                        >
                            <div className="text-2xl mb-2">💬</div>
                            <h4 className="font-semibold">WA Testimonial</h4>
                            <p className="text-xs opacity-90">Generate testimoni WhatsApp</p>
                        </Link>
                        <Link
                            href="/ai-tools/affiliate-script"
                            className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-4 rounded-lg hover:shadow-lg transition-all"
                        >
                            <div className="text-2xl mb-2">🤝</div>
                            <h4 className="font-semibold">Affiliate Script</h4>
                            <p className="text-xs opacity-90">Script affiliate marketing</p>
                        </Link>
                    </div>
                </div>
            </div>
        </AppShell>
    );
}