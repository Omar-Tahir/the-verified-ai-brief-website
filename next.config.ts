import type { NextConfig } from "next";
const csp = ["default-src 'self'","script-src 'self' 'unsafe-inline'","style-src 'self' 'unsafe-inline'","font-src 'self'","img-src 'self' data: blob:","connect-src 'self'","frame-src 'none'","frame-ancestors 'none'","base-uri 'self'","form-action 'self'","object-src 'none'","upgrade-insecure-requests"].join("; ");
const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    // Source art is at most 1280px wide; never offer 1920/2048/3840 variants.
    deviceSizes: [360, 480, 640, 768, 1024, 1280],
    imageSizes: [64, 96, 128, 256, 384],
    formats: ["image/avif", "image/webp"],
  },
  async headers(){return [{source:"/:path*",headers:[
    {key:"Content-Security-Policy",value:csp},
    {key:"Strict-Transport-Security",value:"max-age=63072000; includeSubDomains; preload"},
    {key:"X-Content-Type-Options",value:"nosniff"},
    {key:"X-Frame-Options",value:"DENY"},
    {key:"Referrer-Policy",value:"strict-origin-when-cross-origin"},
    {key:"Permissions-Policy",value:"camera=(), microphone=(), geolocation=(), payment=()"},
    {key:"Cross-Origin-Opener-Policy",value:"same-origin"}
  ]}]},
  async redirects(){return [
    {source:"/articles/eu-algorithm-firing-draft",destination:"/articles/eu-quality-jobs-act-ai-firing-ban-48-million",permanent:true},
    {source:"/category/bans",destination:"/category/regulation",permanent:true},
    {source:"/topics/ai-lawsuits",destination:"/category/lawsuits",permanent:true},
    {source:"/topics/ai-jobs",destination:"/category/jobs",permanent:true},
    {source:"/topics/ai-regulation",destination:"/category/regulation",permanent:true},
    {source:"/topics/ai-cheating",destination:"/category/cheating",permanent:true},
    {source:"/about.html",destination:"/about",permanent:true},
    {source:"/contact.html",destination:"/contact",permanent:true},
    {source:"/privacy.html",destination:"/privacy",permanent:true},
    {source:"/how-we-verify.html",destination:"/how-we-verify",permanent:true},
    {source:"/articles/:slug.html",destination:"/articles/:slug",permanent:true}
  ]}
};
export default nextConfig;
