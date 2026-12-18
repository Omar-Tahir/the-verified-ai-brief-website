import { deterministicAnswer, geminiPhrase } from "@/lib/chat";
import { rateLimit } from "@/lib/security";

export async function POST(req: Request) {
  if (!rateLimit(req, "chat", 20)) return Response.json({ error: "Too many questions. Try again in a minute." }, { status: 429 });
  const body = await req.json().catch(() => null) as { question?: unknown; website?: unknown } | null;
  if (body?.website) return Response.json({ error: "Invalid request." }, { status: 400 }); // honeypot
  const question = typeof body?.question === "string" ? body.question.trim() : "";
  if (!question || question.length > 500) return Response.json({ error: "Ask a question up to 500 characters." }, { status: 400 });
  const base = deterministicAnswer(question);
  const phrased = await geminiPhrase(question, base);
  return Response.json({ ...base, answer: phrased ?? base.answer, grounded: true, stored: false });
}
