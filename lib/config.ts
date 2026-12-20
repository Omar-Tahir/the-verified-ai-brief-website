export const site = {
  name: "The Verified AI Brief",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://theverifiedaibrief.com",
  // Public contact inbox (Zoho Mail mailbox; also newsletter From/reply-to).
  email: "editor@theverifiedaibrief.com",
  emailLive: true,
  social: {
    youtube: "https://www.youtube.com/@TheVerifiedAIBrief",
    youtubeLabel: "YouTube — @TheVerifiedAIBrief",
    // No vanity username exists yet; href is the real Page, label never shows the numeric ID.
    facebook: "https://www.facebook.com/profile.php?id=61597339225475",
    facebookLabel: "Facebook — The Verified AI Brief",
    x: "https://x.com/TheVABriefAI",
    xLabel: "X — @TheVABriefAI",
    instagram: "https://www.instagram.com/thevabriefai",
    instagramLabel: "Instagram — @thevabriefai",
    tiktok: "https://www.tiktok.com/@thevabriefai",
    tiktokLabel: "TikTok — @thevabriefai",
  },
  legal: {
    entity: "Operated by founder Omar" as string | null, // Registered entity to be named if/when formed
    jurisdiction: null as string | null, // Not stated; do not invent
    emailProcessor: "Zoho Mail (mailbox) and Resend (newsletter sending)",
    hostingProcessor: "Vercel",
    effectiveDate: "18 December 2026",
  },
};
