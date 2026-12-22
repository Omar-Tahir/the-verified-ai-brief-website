import type { NextConfig } from "next";
const csp = ["default-src 'self'","script-src 'self' 'unsafe-inline'","style-src 'self' 'unsafe-inline'","font-src 'self'","img-src 'self' data: blob:","connect-src 'self'","frame-src 'none'","frame-ancestors 'none'","base-uri 'self'","form-action 'self'","object-src 'none'","upgrade-insecure-requests"].join("; ");
const nextConfig: NextConfig = {
  poweredByHeader: false,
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
    {source:"/about.html",destination:"/about",permanent:true},
    {source:"/contact.html",destination:"/contact",permanent:true},
    {source:"/privacy.html",destination:"/privacy",permanent:true},
    {source:"/how-we-verify.html",destination:"/how-we-verify",permanent:true},
    {source:"/articles/:slug.html",destination:"/articles/:slug",permanent:true}
  ]}
};
export default nextConfig;
