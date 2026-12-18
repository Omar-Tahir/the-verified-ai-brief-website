// Bespoke editorial SVG art: navy/gold conceptual motifs, per-story variation, no baked headline text.
// Variant A (default): deep navy, motif + orbital rings + data ticks. B: seal & ledger. C: light editorial.
const motifs: Record<string, React.ReactNode> = {
  scales: (<><path d="M320 60v180M240 90h160M240 90l-45 80h90zM400 90l-45 80h90z" stroke="#f2b705" strokeWidth="7" fill="none" strokeLinejoin="round"/><path d="M195 170a45 18 0 0 0 90 0M355 170a45 18 0 0 0 90 0" fill="#f2b705" opacity=".85"/><rect x="270" y="245" width="100" height="14" rx="7" fill="#f2b705"/></>),
  shield: (<><path d="M320 45l95 35v85c0 65-42 105-95 130-53-25-95-65-95-130V80z" fill="none" stroke="#f2b705" strokeWidth="8"/><path d="M275 165l32 32 62-68" stroke="#fff" strokeWidth="13" fill="none" strokeLinecap="round" strokeLinejoin="round"/></>),
  globe: (<><circle cx="320" cy="170" r="105" fill="none" stroke="#f2b705" strokeWidth="7"/><ellipse cx="320" cy="170" rx="48" ry="105" fill="none" stroke="#8fa3d9" strokeWidth="4"/><path d="M215 170h210M232 112h176M232 228h176" stroke="#8fa3d9" strokeWidth="4"/></>),
  doc: (<><rect x="245" y="45" width="150" height="250" rx="10" fill="#f6f7fb"/><path d="M270 95h100M270 130h100M270 165h70" stroke="#16295e" strokeWidth="9" strokeLinecap="round"/><path d="M272 225l22 22 46-52" stroke="#d99e00" strokeWidth="12" fill="none" strokeLinecap="round"/></>),
  chat: (<><rect x="205" y="80" width="230" height="130" rx="24" fill="#f6f7fb"/><path d="M270 210l-15 55 70-55" fill="#f6f7fb"/><circle cx="270" cy="145" r="13" fill="#16295e"/><circle cx="320" cy="145" r="13" fill="#d99e00"/><circle cx="370" cy="145" r="13" fill="#16295e"/><rect x="430" y="55" width="58" height="58" rx="12" fill="none" stroke="#f2b705" strokeWidth="7"/><path d="M445 70v28M445 106v.1" stroke="#f2b705" strokeWidth="8" strokeLinecap="round"/></>),
  human: (<><circle cx="320" cy="105" r="42" fill="#f2b705"/><path d="M235 285c8-62 45-92 85-92s77 30 85 92z" fill="#f6f7fb"/><path d="M150 120h70M420 120h70" stroke="#8fa3d9" strokeWidth="6" strokeLinecap="round" strokeDasharray="2 14"/></>),
  coin: (<><circle cx="320" cy="170" r="105" fill="none" stroke="#f2b705" strokeWidth="9"/><circle cx="320" cy="170" r="86" fill="none" stroke="#8fa3d9" strokeWidth="3"/><text x="320" y="205" textAnchor="middle" fontSize="105" fontWeight="800" fill="#fff" fontFamily="Georgia,serif">$1</text></>),
  exam: (<><rect x="230" y="50" width="180" height="240" rx="12" fill="#f6f7fb"/><path d="M258 105h124M258 145h124M258 185h80" stroke="#16295e" strokeWidth="9" strokeLinecap="round"/><circle cx="392" cy="248" r="42" fill="#b91c1c"/><path d="M372 228l40 40M412 228l-40 40" stroke="#fff" strokeWidth="11" strokeLinecap="round"/></>),
};
export const artMotif: Record<string, string> = {
  "states-sue-ai-giants": "scales", "ai-agent-degree": "doc", "stubb-trump-ai-rules": "globe",
  "turin-judge-chatgpt-rulings": "shield", "characterai-chats-sale": "chat",
  "eu-algorithm-firing-draft": "human", "jensen-huang-one-dollar-salary": "coin", "korea-ai-exam-ban": "exam",
};
const seed = (slug: string) => [...slug].reduce((n, c) => n + c.charCodeAt(0), 0);

export function EditorialArt({ slug, title, className = "", variant = "a" }: { slug: string; title: string; className?: string; variant?: "a" | "b" | "c" }) {
  const motif = motifs[artMotif[slug] ?? "shield"];
  const s = seed(slug);
  const ticks = Array.from({ length: 7 }, (_, i) => 70 + ((s * (i + 3)) % 500));
  if (variant === "b") return (
    <svg viewBox="0 0 640 360" role="img" aria-label={`Editorial illustration for: ${title}`} className={className} preserveAspectRatio="xMidYMid slice">
      <rect width="640" height="360" fill="#0a1738" />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M60 ${70 + i * 42}h${300 + ((s + i * 37) % 160)}`} stroke="#24366e" strokeWidth="10" strokeLinecap="round" />)}
      <circle cx="500" cy="180" r="112" fill="none" stroke="#f2b705" strokeWidth="6" />
      <circle cx="500" cy="180" r="92" fill="#101f4d" stroke="#8fa3d9" strokeWidth="2" strokeDasharray="4 8" />
      <g transform="translate(302,68) scale(0.62)">{motif}</g>
      <path d="M0 336h640" stroke="#f2b705" strokeWidth="4" />
    </svg>);
  if (variant === "c") return (
    <svg viewBox="0 0 640 360" role="img" aria-label={`Editorial illustration for: ${title}`} className={className} preserveAspectRatio="xMidYMid slice">
      <rect width="640" height="360" fill="#f4f1e8" />
      <circle cx="320" cy="175" r="138" fill="#0b183d" />
      <circle cx="320" cy="175" r="152" fill="none" stroke="#d99e00" strokeWidth="3" />
      {motif}
      <path d="M48 48h120M48 312h120M472 48h120M472 312h120" stroke="#16295e" strokeWidth="4" strokeLinecap="round" opacity=".5" />
    </svg>);
  return (
    <svg viewBox="0 0 640 360" role="img" aria-label={`Editorial illustration for: ${title}`} className={className} preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id={`g-${slug}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#0d1d4d"/><stop offset="1" stopColor="#04091f"/></linearGradient></defs>
      <rect width="640" height="360" fill={`url(#g-${slug})`} />
      <circle cx="320" cy="172" r="142" fill="none" stroke="#24366e" strokeWidth="2" />
      <circle cx="320" cy="172" r="162" fill="none" stroke="#f2b705" strokeWidth="2" strokeDasharray="3 12" opacity=".65" />
      {ticks.map((x, i) => <rect key={i} x={x} y={292 - ((s + i * 29) % 44)} width="5" height={26 + ((s + i * 29) % 44)} fill="#8fa3d9" opacity=".45" />)}
      <path d="M0 318h640" stroke="#f2b705" strokeWidth="3" opacity=".8" />
      {motif}
    </svg>);
}
