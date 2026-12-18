export const site = {
  name: "The Verified AI Brief",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://theverifiedaibrief.com",
  // Domain mailbox is the public identity; setup (SPF/DKIM/DMARC) is an owner launch step.
  email: "editor@theverifiedaibrief.com",
  emailLive: false,
  social: {
    youtube: "https://www.youtube.com/@TheVerifiedAIBrief",
    youtubeLabel: "YouTube — @TheVerifiedAIBrief",
    // No vanity username exists yet; href is the real Page, label never shows the numeric ID.
    facebook: "https://www.facebook.com/profile.php?id=61597339225475",
    facebookLabel: "Facebook — The Verified AI Brief",
    x: "https://x.com/TheVABriefAI",
    xLabel: "X — @TheVABriefAI",
  },
  legal: {
    entity: null as string | null, // PENDING OWNER INPUT: legal entity name
    jurisdiction: null as string | null, // PENDING OWNER INPUT: governing jurisdiction
    emailProcessor: null as string | null, // PENDING OWNER INPUT: newsletter/email processor
    hostingProcessor: "Vercel",
    effectiveDate: "18 December 2026",
  },
};
