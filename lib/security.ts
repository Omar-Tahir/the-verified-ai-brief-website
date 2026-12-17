const hits = new Map<string, { count: number; reset: number }>();
export function rateLimit(req: Request, key: string, limit = 5, windowMs = 60_000): boolean {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const id = `${key}:${ip}`; const now = Date.now();
  const cur = hits.get(id);
  if (!cur || cur.reset < now) { hits.set(id, { count: 1, reset: now + windowMs }); return true; }
  cur.count += 1; return cur.count <= limit;
}
export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) && v.length <= 254;
export function formRedirect(req: Request, path: string) {
  return Response.redirect(new URL(path, req.url), 303);
}
