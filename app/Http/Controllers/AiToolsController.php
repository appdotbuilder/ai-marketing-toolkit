<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\AiGeneration;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class AiToolsController extends Controller
{
    /**
     * Display a listing of AI tools.
     */
    public function index()
    {
        $user = Auth::user();
        
        return Inertia::render('ai-tools/index', [
            'user' => $user,
            'stats' => [
                'total_generations' => $user->aiGenerations()->count(),
                'tokens_remaining' => $user->tokens,
                'is_pro' => $user->is_pro,
                'pro_expires_at' => $user->pro_expires_at,
            ]
        ]);
    }

    /**
     * Store a newly created AI generation.
     */
    public function store(Request $request)
    {
        $user = Auth::user();
        
        if (!$user->canUseFeature()) {
            return back()->with('error', 'Tokens habis! Upgrade ke Pro untuk melanjutkan.');
        }

        $type = $request->get('type');
        
        switch ($type) {
            case 'landing_page':
                return $this->handleLandingPage($request);
            case 'veo3_prompt':
                return $this->handleVeo3Prompt($request);
            case 'wa_testimonial':
                return $this->handleWaTestimonial($request);
            case 'affiliate_script':
                return $this->handleAffiliateScript($request);
            case 'ads_image':
                return $this->handleAdsImage($request);
            default:
                return back()->with('error', 'Invalid AI tool type.');
        }
    }

    /**
     * Handle landing page generation.
     */
    protected function handleLandingPage(Request $request)
    {
        $request->validate([
            'product_name' => 'required|string|max:255',
            'product_description' => 'required|string|max:1000',
            'target_audience' => 'required|string|max:255',
            'key_benefits' => 'required|array|min:1',
            'key_benefits.*' => 'string|max:255',
        ]);

        $user = Auth::user();
        $inputData = $request->only(['product_name', 'product_description', 'target_audience', 'key_benefits']);
        $generatedContent = $this->generateLandingPageContent($inputData);
        
        AiGeneration::create([
            'user_id' => $user->id,
            'type' => 'landing_page',
            'input_data' => $inputData,
            'generated_content' => $generatedContent,
            'tokens_used' => 1,
        ]);
        
        $user->consumeToken();
        
        return Inertia::render('ai-tools/landing-page', [
            'generated_content' => $generatedContent,
            'input_data' => $inputData,
        ]);
    }

    /**
     * Handle VEO 3 prompt generation.
     */
    protected function handleVeo3Prompt(Request $request)
    {
        $request->validate([
            'video_topic' => 'required|string|max:255',
            'video_length' => 'required|in:30,60,90,120',
            'tone' => 'required|in:professional,casual,energetic,friendly',
            'target_platform' => 'required|in:youtube,tiktok,instagram,facebook',
        ]);

        $user = Auth::user();
        $inputData = $request->only(['video_topic', 'video_length', 'tone', 'target_platform']);
        $generatedContent = $this->generateVeo3PromptContent($inputData);
        
        AiGeneration::create([
            'user_id' => $user->id,
            'type' => 'veo3_prompt',
            'input_data' => $inputData,
            'generated_content' => $generatedContent,
            'tokens_used' => 1,
        ]);
        
        $user->consumeToken();
        
        return Inertia::render('ai-tools/veo3-prompt', [
            'generated_content' => $generatedContent,
            'input_data' => $inputData,
        ]);
    }

    /**
     * Handle WhatsApp testimonial generation.
     */
    protected function handleWaTestimonial(Request $request)
    {
        $request->validate([
            'product_name' => 'required|string|max:255',
            'customer_name' => 'required|string|max:100',
            'satisfaction_level' => 'required|in:good,great,excellent,amazing',
            'key_points' => 'required|array|min:1',
            'key_points.*' => 'string|max:255',
        ]);

        $user = Auth::user();
        $inputData = $request->only(['product_name', 'customer_name', 'satisfaction_level', 'key_points']);
        $generatedContent = $this->generateWaTestimonialContent($inputData);
        
        AiGeneration::create([
            'user_id' => $user->id,
            'type' => 'wa_testimonial',
            'input_data' => $inputData,
            'generated_content' => $generatedContent,
            'tokens_used' => 1,
        ]);
        
        $user->consumeToken();
        
        return Inertia::render('ai-tools/wa-testimonial', [
            'generated_content' => $generatedContent,
            'input_data' => $inputData,
        ]);
    }

    /**
     * Handle affiliate script generation.
     */
    protected function handleAffiliateScript(Request $request)
    {
        $request->validate([
            'product_name' => 'required|string|max:255',
            'commission_rate' => 'required|numeric|min:1|max:50',
            'target_audience' => 'required|string|max:255',
            'script_type' => 'required|in:social_media,email,blog_post,video',
        ]);

        $user = Auth::user();
        $inputData = $request->only(['product_name', 'commission_rate', 'target_audience', 'script_type']);
        $generatedContent = $this->generateAffiliateScriptContent($inputData);
        
        AiGeneration::create([
            'user_id' => $user->id,
            'type' => 'affiliate_script',
            'input_data' => $inputData,
            'generated_content' => $generatedContent,
            'tokens_used' => 1,
        ]);
        
        $user->consumeToken();
        
        return Inertia::render('ai-tools/affiliate-script', [
            'generated_content' => $generatedContent,
            'input_data' => $inputData,
        ]);
    }

    /**
     * Handle ads image generation.
     */
    protected function handleAdsImage(Request $request)
    {
        $request->validate([
            'product_name' => 'required|string|max:255',
            'image_style' => 'required|in:modern,vintage,minimalist,bold,elegant',
            'color_scheme' => 'required|in:bright,dark,pastel,monochrome,colorful',
            'ad_platform' => 'required|in:instagram,facebook,google,tiktok',
        ]);

        $user = Auth::user();
        $inputData = $request->only(['product_name', 'image_style', 'color_scheme', 'ad_platform']);
        $generatedContent = $this->generateAdsImageContent($inputData);
        
        AiGeneration::create([
            'user_id' => $user->id,
            'type' => 'ads_image',
            'input_data' => $inputData,
            'generated_content' => $generatedContent,
            'tokens_used' => 1,
        ]);
        
        $user->consumeToken();
        
        return Inertia::render('ai-tools/ads-image', [
            'generated_content' => $generatedContent,
            'input_data' => $inputData,
        ]);
    }

    /**
     * Generate landing page content.
     */
    protected function generateLandingPageContent($data): string
    {
        $benefits = implode(', ', $data['key_benefits']);
        
        return "
# Landing Page: {$data['product_name']}

## Hero Section
**Headline:** Revolusi {$data['target_audience']} dengan {$data['product_name']}!

**Subheadline:** {$data['product_description']}

## Key Benefits
" . implode("\n", array_map(fn($benefit) => "✅ $benefit", $data['key_benefits'])) . "

## Call to Action
**Primary CTA:** Dapatkan {$data['product_name']} Sekarang!
**Secondary CTA:** Pelajari Lebih Lanjut

## Social Proof Section
*\"Produk terbaik untuk {$data['target_audience']}! Sangat merekomendasikan {$data['product_name']}.\"*
- Customer Review

## FAQ Section
**Q: Apakah {$data['product_name']} cocok untuk saya?**
A: Ya! Produk ini dirancang khusus untuk {$data['target_audience']} yang ingin merasakan {$benefits}.

## Footer
Hubungi kami untuk informasi lebih lanjut tentang {$data['product_name']}.
        ";
    }

    /**
     * Generate VEO 3 prompt content.
     */
    protected function generateVeo3PromptContent($data): string
    {
        $tone_descriptions = [
            'professional' => 'formal dan authoritative',
            'casual' => 'santai dan friendly',
            'energetic' => 'bersemangat dan dinamis',
            'friendly' => 'ramah dan approachable'
        ];

        return "
# VEO 3 Video Script: {$data['video_topic']}

## Video Specifications
- **Duration:** {$data['video_length']} seconds
- **Platform:** {$data['target_platform']}
- **Tone:** {$tone_descriptions[$data['tone']]}

## Scene Breakdown

### Opening (0-10s)
**Visuals:** Hook yang menarik perhatian tentang {$data['video_topic']}
**Narration:** \"Apakah Anda tahu bahwa {$data['video_topic']}...?\"

### Main Content (10-" . ($data['video_length'] - 15) . "s)
**Visuals:** Demonstrasi atau penjelasan visual tentang {$data['video_topic']}
**Narration:** Penjelasan lengkap dengan tone {$data['tone']}

### Call to Action (" . ($data['video_length'] - 15) . "-{$data['video_length']}s)
**Visuals:** CTA yang jelas dan menarik
**Narration:** \"Jangan lewatkan kesempatan ini! Like, share, dan follow!\"

## Technical Notes
- Optimized for {$data['target_platform']} format
- Include engaging transitions
- Add background music that matches {$data['tone']} tone
        ";
    }

    /**
     * Generate WhatsApp testimonial content.
     */
    protected function generateWaTestimonialContent($data): string
    {
        $satisfaction_emojis = [
            'good' => '👍',
            'great' => '😊',
            'excellent' => '⭐',
            'amazing' => '🤩'
        ];

        $points = implode("\n", array_map(fn($point) => "✅ $point", $data['key_points']));

        return "
# WhatsApp Testimonial Generator

## Testimonial Message:

---

Halo! Saya {$data['customer_name']} mau share pengalaman saya dengan {$data['product_name']} {$satisfaction_emojis[$data['satisfaction_level']]}

{$points}

Honestly, saya {$data['satisfaction_level']} banget dengan hasilnya! Buat yang masih ragu-ragu, seriously this is worth it 💯

Thanks banget ya untuk produk yang berkualitas! Definitely will recommend to my friends! 🙌

#testimonial #{$data['product_name']} #review

---

## Alternative Versions:

### Version 2 (More Casual):
Guys! Just tried {$data['product_name']} and WOW {$satisfaction_emojis[$data['satisfaction_level']]}

{$points}

No regret sama sekali! Worth every penny 💰
Siapa yang butuh recommendation, DM me ya! 

### Version 3 (More Detailed):
Update: Setelah pakai {$data['product_name']} selama beberapa waktu...

{$points}

Result: {$data['satisfaction_level']} banget! Makasih seller yang recommended this 🙏
        ";
    }

    /**
     * Generate affiliate script content.
     */
    protected function generateAffiliateScriptContent($data): string
    {
        return "
# Affiliate Marketing Script: {$data['product_name']}

## Script for {$data['script_type']}

### Hook
Attention {$data['target_audience']}! Saya punya sesuatu yang game-changing untuk Anda...

### Problem Identification
Sebagai {$data['target_audience']}, pasti Anda pernah mengalami...

### Solution Introduction
Nah, saya mau share tentang {$data['product_name']} yang udah terbukti membantu ribuan orang!

### Benefits Highlight
Kenapa {$data['product_name']} berbeda?
✅ Terbukti efektif untuk {$data['target_audience']}
✅ Hasil yang bisa dilihat dalam waktu singkat
✅ Sudah dipercaya oleh ribuan customer
✅ Garansi 100% uang kembali

### Social Proof
\"Best investment saya tahun ini!\" - Customer Review
\"Game changer banget untuk {$data['target_audience']}!\" - Verified Buyer

### Urgency & Scarcity
PROMO TERBATAS! Hanya untuk 100 pembeli pertama hari ini!

### Call to Action
Klik link di bio sekarang juga! ⬆️
Atau DM saya langsung untuk fast response! 💬

### Commission Info
*Dapatkan komisi {$data['commission_rate']}% untuk setiap penjualan!*

## Tracking Tips:
- Gunakan kode referral unik
- Monitor conversion rate
- A/B test different CTAs
- Follow up dengan leads
        ";
    }

    /**
     * Generate ads image content.
     */
    protected function generateAdsImageContent($data): string
    {
        return "
# AI Image Generation Prompt: {$data['product_name']} Ad

## Primary Prompt
Create a {$data['image_style']} style advertisement image for {$data['product_name']} with {$data['color_scheme']} color scheme, optimized for {$data['ad_platform']} platform.

## Detailed Specifications

### Visual Elements:
- **Style:** {$data['image_style']} design aesthetic
- **Colors:** {$data['color_scheme']} color palette
- **Platform:** Optimized for {$data['ad_platform']} dimensions
- **Product:** {$data['product_name']} as main focus

### Composition:
- Clean, professional layout
- Eye-catching headline space
- Product showcase area
- Clear call-to-action section

### Technical Requirements:
- High resolution (minimum 1080x1080 for Instagram, adjust for other platforms)
- Brand-safe colors
- Readable text overlay space
- Platform-specific aspect ratio

## Alternative Prompts:

### Version 2 (More Specific):
Design a {$data['image_style']} {$data['ad_platform']} ad featuring {$data['product_name']}, using {$data['color_scheme']} colors, with modern typography and compelling visual hierarchy.

### Version 3 (Artistic):
Create an artistic {$data['image_style']} advertisement for {$data['product_name']}, incorporating {$data['color_scheme']} tones, suitable for {$data['ad_platform']} marketing campaign.

## Recommended Tools:
- Midjourney
- DALL-E 3
- Stable Diffusion
- Adobe Firefly

## Post-Processing Tips:
- Add brand logo
- Include compelling headline
- Ensure text readability
- Test on mobile devices
        ";
    }
}