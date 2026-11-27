/* ==========================================================================
   AI ZONE - Default Store Data & Developer Configuration
   ========================================================================== */

const DEFAULT_STORE_CONFIG = {
    storeName: "AI ZONE",
    adminPassword: "admin123",
    whatsappNumber: "923000000000",
    displayPhone: "[ADD WHATSAPP NUMBER]",
    whatsappChannelUrl: "https://whatsapp.com/channel/YOUR_CHANNEL_LINK",
    bankName: "[ADD BANK NAME]",
    accountTitle: "[ADD ACCOUNT TITLE]",
    accountNumber: "[ADD ACCOUNT NUMBER]"
};

const DEFAULT_AI_TOOLS = [
    {
        id: "capcut-pro",
        name: "CapCut Pro (Private / Shared)",
        category: "video-editing",
        categoryLabel: "Video Editing",
        price: 1200,
        oldPrice: 2500,
        soldCount: 48,
        warranty: "Replacement / Refund Guarantee",
        badge: "BEST SELLER",
        image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=600&q=80",
        description: "Unlock all Pro AI effects, auto-captions, vocal isolation, and 4K 60fps exports."
    },
    {
        id: "runway-ml",
        name: "Runway ML Gen-3 Alpha",
        category: "video-editing",
        categoryLabel: "Video Editing",
        price: 3500,
        oldPrice: 6000,
        soldCount: 19,
        warranty: "Replacement / Refund Guarantee",
        badge: "AI VIDEO",
        image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",
        description: "Text-to-video, AI green screen, inpainting, and cinematic motion brush tools."
    },
    {
        id: "topaz-video-ai",
        name: "Topaz Video AI Suite",
        category: "video-editing",
        categoryLabel: "Video Editing",
        price: 2800,
        oldPrice: 5500,
        soldCount: 24,
        warranty: "Replacement / Refund Guarantee",
        badge: "4K UPSCALE",
        image: "https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=600&q=80",
        description: "Upscale low-res footage to crisp 4K/8K, denoise, and add 60fps smooth slow-motion."
    },
    {
        id: "opus-clip",
        name: "OpusClip Pro AI",
        category: "video-clipping",
        categoryLabel: "Video Maker & Clipping",
        price: 2200,
        oldPrice: 4500,
        soldCount: 31,
        warranty: "Replacement / Refund Guarantee",
        badge: "POPULAR",
        image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=600&q=80",
        description: "Turn 1 long YouTube video into 10 Shorts/Reels with virality score & dynamic captions."
    },
    {
        id: "invideo-ai",
        name: "InVideo AI Studio Plus",
        category: "video-clipping",
        categoryLabel: "Video Maker & Clipping",
        price: 2400,
        oldPrice: 4800,
        soldCount: 27,
        warranty: "Replacement / Refund Guarantee",
        badge: "TEXT TO VIDEO",
        image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=600&q=80",
        description: "Generate complete script, voiceover, stock footage, and subtitles from a single prompt."
    },
    {
        id: "vidyo-ai",
        name: "Vidyo.ai / Quso Pro",
        category: "video-clipping",
        categoryLabel: "Video Maker & Clipping",
        price: 1900,
        oldPrice: 3800,
        soldCount: 15,
        warranty: "Replacement / Refund Guarantee",
        badge: "AUTO CLIP",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80",
        description: "Instant podcast clipping, auto-reframing for vertical screens, and branded templates."
    },
    {
        id: "elevenlabs-creator",
        name: "ElevenLabs Creator Plan",
        category: "voiceover",
        categoryLabel: "Voiceover Tools",
        price: 2500,
        oldPrice: 5500,
        soldCount: 42,
        warranty: "Replacement / Refund Guarantee",
        badge: "TOP RATED",
        image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=600&q=80",
        description: "Realistic AI voices, instant voice cloning, and multi-language dubbing studio."
    },
    {
        id: "murf-ai",
        name: "Murf.ai Pro Studio",
        category: "voiceover",
        categoryLabel: "Voiceover Tools",
        price: 2100,
        oldPrice: 4200,
        soldCount: 18,
        warranty: "Replacement / Refund Guarantee",
        badge: "STUDIO VOICE",
        image: "https://images.unsplash.com/photo-1589903308904-1010c2294adc?auto=format&fit=crop&w=600&q=80",
        description: "120+ realistic AI voices with pitch, speed, and emphasis control for YouTube & ads."
    },
    {
        id: "lovo-ai",
        name: "LOVO AI (Genny Pro)",
        category: "voiceover",
        categoryLabel: "Voiceover Tools",
        price: 1800,
        oldPrice: 3600,
        soldCount: 14,
        warranty: "Replacement / Refund Guarantee",
        badge: "VOICE SUITE",
        image: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=600&q=80",
        description: "Expressive AI voice generator with 25+ vocal styles for storytelling and narration."
    },
    {
        id: "semrush-guru",
        name: "SEMrush Guru Account",
        category: "seo-tools",
        categoryLabel: "SEO Tools",
        price: 1800,
        oldPrice: 4500,
        soldCount: 39,
        warranty: "Replacement / Refund Guarantee",
        badge: "TOP SEO",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
        description: "Complete keyword magic tool, competitor traffic analytics, site audit & backlink tracker."
    },
    {
        id: "ahrefs-lite",
        name: "Ahrefs Agency Access",
        category: "seo-tools",
        categoryLabel: "SEO Tools",
        price: 2600,
        oldPrice: 6000,
        soldCount: 29,
        warranty: "Replacement / Refund Guarantee",
        badge: "PRO SUITE",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80",
        description: "Deep backlink analysis, keyword difficulty checker, and content explorer."
    },
    {
        id: "surfer-seo",
        name: "Surfer SEO + AI Writer",
        category: "seo-tools",
        categoryLabel: "SEO Tools",
        price: 2300,
        oldPrice: 5000,
        soldCount: 21,
        warranty: "Replacement / Refund Guarantee",
        badge: "CONTENT SEO",
        image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=600&q=80",
        description: "Write Google-ranking articles with real-time NLP keyword scoring and SERP analyzer."
    }
];
