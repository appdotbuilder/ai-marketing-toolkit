import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';

interface Props {
    generated_content: string;
    input_data: {
        product_name: string;
        customer_name: string;
        satisfaction_level: string;
        key_points: string[];
    };
    [key: string]: unknown;
}

export default function WaTestimonial({ generated_content, input_data }: Props) {
    const [copied, setCopied] = useState<string | null>(null);

    const copyToClipboard = (content: string, type: string) => {
        navigator.clipboard.writeText(content);
        setCopied(type);
        setTimeout(() => setCopied(null), 2000);
    };

    // Extract different testimonial versions from generated content
    const testimonialSections = generated_content.split('### Version');
    const mainTestimonial = testimonialSections[0].replace('# WhatsApp Testimonial Generator\n\n## Testimonial Message:\n\n---\n\n', '').replace('\n\n---', '');
    
    const alternativeVersions = testimonialSections.slice(1).map(section => {
        const lines = section.trim().split('\n');
        const title = lines[0].replace(':', '');
        const content = lines.slice(1).join('\n').replace(/^\n+/, '').replace(/\n+$/, '');
        return { title, content };
    });

    const getSatisfactionLabel = (level: string) => {
        const labels: { [key: string]: string } = {
            'good': 'Good - Puas 👍',
            'great': 'Great - Sangat Puas 😊',
            'excellent': 'Excellent - Luar Biasa ⭐',
            'amazing': 'Amazing - Mind-blowing 🤩',
        };
        return labels[level] || level;
    };

    return (
        <AppShell>
            <Head title={`WA Testimonial: ${input_data.product_name} - AI Marketing Tools`} />
            
            <div className="max-w-6xl mx-auto space-y-8">
                {/* Header */}
                <div className="text-center">
                    <div className="text-6xl mb-4">💬</div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                        WhatsApp Testimonial Generated!
                    </h1>
                    <p className="text-lg text-gray-600 dark:text-gray-300">
                        Testimoni untuk <strong>{input_data.product_name}</strong> berhasil dibuat
                    </p>
                </div>

                {/* Input Summary */}
                <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                        📝 Input Summary
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div>
                            <strong className="text-gray-900 dark:text-white">Produk:</strong>
                            <p className="text-gray-600 dark:text-gray-300">{input_data.product_name}</p>
                        </div>
                        <div>
                            <strong className="text-gray-900 dark:text-white">Customer:</strong>
                            <p className="text-gray-600 dark:text-gray-300">{input_data.customer_name}</p>
                        </div>
                        <div>
                            <strong className="text-gray-900 dark:text-white">Level Kepuasan:</strong>
                            <p className="text-gray-600 dark:text-gray-300">{getSatisfactionLabel(input_data.satisfaction_level)}</p>
                        </div>
                        <div className="md:col-span-3">
                            <strong className="text-gray-900 dark:text-white">Key Points:</strong>
                            <ul className="text-gray-600 dark:text-gray-300 mt-1">
                                {input_data.key_points.map((point, index) => (
                                    <li key={index}>• {point}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Main Testimonial */}
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
                    <div className="bg-green-50 dark:bg-green-900/20 px-6 py-4 border-b border-green-200 dark:border-green-800">
                        <div className="flex items-center justify-between">
                            <h3 className="text-lg font-semibold text-green-800 dark:text-green-200">
                                💬 Main Testimonial
                            </h3>
                            <Button
                                onClick={() => copyToClipboard(mainTestimonial, 'main')}
                                size="sm"
                                variant="outline"
                                className="border-green-300 text-green-700 hover:bg-green-100"
                            >
                                {copied === 'main' ? '✅ Copied!' : '📋 Copy'}
                            </Button>
                        </div>
                    </div>
                    <div className="p-6">
                        {/* WhatsApp-style bubble */}
                        <div className="bg-green-500 text-white p-4 rounded-2xl rounded-bl-sm max-w-md shadow-lg">
                            <div className="flex items-center space-x-2 mb-2">
                                <div className="w-8 h-8 bg-green-400 rounded-full flex items-center justify-center text-sm font-bold">
                                    {input_data.customer_name.charAt(0)}
                                </div>
                                <span className="font-semibold">{input_data.customer_name}</span>
                            </div>
                            <div className="text-sm leading-relaxed whitespace-pre-wrap">
                                {mainTestimonial}
                            </div>
                            <div className="text-xs opacity-75 mt-2 text-right">
                                ✓✓ 12:34
                            </div>
                        </div>
                    </div>
                </div>

                {/* Alternative Versions */}
                {alternativeVersions.length > 0 && (
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white text-center">
                            🎭 Alternative Versions
                        </h3>
                        {alternativeVersions.map((version, index) => (
                            <div key={index} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
                                <div className="bg-blue-50 dark:bg-blue-900/20 px-6 py-4 border-b border-blue-200 dark:border-blue-800">
                                    <div className="flex items-center justify-between">
                                        <h4 className="text-lg font-semibold text-blue-800 dark:text-blue-200">
                                            {version.title}
                                        </h4>
                                        <Button
                                            onClick={() => copyToClipboard(version.content, `alt-${index}`)}
                                            size="sm"
                                            variant="outline"
                                            className="border-blue-300 text-blue-700 hover:bg-blue-100"
                                        >
                                            {copied === `alt-${index}` ? '✅ Copied!' : '📋 Copy'}
                                        </Button>
                                    </div>
                                </div>
                                <div className="p-6">
                                    <div className="bg-blue-500 text-white p-4 rounded-2xl rounded-bl-sm max-w-md shadow-lg">
                                        <div className="flex items-center space-x-2 mb-2">
                                            <div className="w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center text-sm font-bold">
                                                {input_data.customer_name.charAt(0)}
                                            </div>
                                            <span className="font-semibold">{input_data.customer_name}</span>
                                        </div>
                                        <div className="text-sm leading-relaxed whitespace-pre-wrap">
                                            {version.content}
                                        </div>
                                        <div className="text-xs opacity-75 mt-2 text-right">
                                            ✓✓ 12:34
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Usage Guide */}
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                        📱 Cara Menggunakan Testimoni
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                        <div>
                            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Platform Sosial Media:</h4>
                            <ul className="text-gray-600 dark:text-gray-300 space-y-1">
                                <li>• Instagram Stories & Post</li>
                                <li>• Facebook Business Page</li>
                                <li>• TikTok Video Caption</li>
                                <li>• WhatsApp Business Status</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Marketing Materials:</h4>
                            <ul className="text-gray-600 dark:text-gray-300 space-y-1">
                                <li>• Website testimonial section</li>
                                <li>• Email marketing campaign</li>
                                <li>• Brochure dan flyer</li>
                                <li>• Marketplace product description</li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-center space-x-4">
                    <Link
                        href="/ai-tools/wa-testimonial"
                        className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
                    >
                        🔄 Generate New Testimonial
                    </Link>
                    <Link
                        href="/dashboard"
                        className="bg-gray-600 hover:bg-gray-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
                    >
                        🏠 Back to Dashboard
                    </Link>
                </div>

                {/* Other Tools Suggestion */}
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                        🛠️ Tools Lainnya untuk Social Proof
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Link
                            href="/ai-tools/landing-page"
                            className="bg-gradient-to-r from-blue-500 to-purple-500 text-white p-4 rounded-lg hover:shadow-lg transition-all"
                        >
                            <div className="text-2xl mb-2">🎯</div>
                            <h4 className="font-semibold">Landing Page Generator</h4>
                            <p className="text-xs opacity-90">Include testimonial di landing page</p>
                        </Link>
                        <Link
                            href="/ai-tools/veo3-prompt"
                            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-4 rounded-lg hover:shadow-lg transition-all"
                        >
                            <div className="text-2xl mb-2">🎬</div>
                            <h4 className="font-semibold">VEO 3 Prompter</h4>
                            <p className="text-xs opacity-90">Script video testimonial</p>
                        </Link>
                        <Link
                            href="/ai-tools/ads-image"
                            className="bg-gradient-to-r from-pink-500 to-red-500 text-white p-4 rounded-lg hover:shadow-lg transition-all"
                        >
                            <div className="text-2xl mb-2">🖼️</div>
                            <h4 className="font-semibold">Ads Image Generator</h4>
                            <p className="text-xs opacity-90">Visual dengan testimoni</p>
                        </Link>
                    </div>
                </div>
            </div>
        </AppShell>
    );
}