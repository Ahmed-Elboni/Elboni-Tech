const hits = new Map<string, number[]>(); // best-effort limit, per server instance

const clean = (v: unknown, max = 200) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  if (recent.length >= 5) return Response.json({ ok: false }, { status: 429 });
  hits.set(ip, [...recent, now]);

  const body = await req.json().catch(() => null);
  if (!body) return Response.json({ ok: false }, { status: 400 });
  if (body.website) return Response.json({ ok: true }); // honeypot: bot

  const name = clean(body.name);
  const phone = clean(body.phone, 30);
  const email = clean(body.email);
  const message = clean(body.message, 3000);
  if (!name || !/^\+?[\d\s-]{8,20}$/.test(phone) || !message ||
      (email && !/^\S+@\S+\.\S+$/.test(email))) {
    return Response.json({ ok: false }, { status: 400 });
  }

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM) {
    console.error("Contact form: missing env variables");
    return Response.json({ ok: false }, { status: 500 });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: CONTACT_FROM,
      to: CONTACT_TO,
      reply_to: email || undefined,
      subject: "New lead - ElBoni Tech",
      text: [`Name: ${name}`, `Phone: ${phone}`, `Email: ${email}`,
        `Country: ${clean(body.country)}`, `Service: ${clean(body.service)}`,
        `Budget: ${clean(body.budget)}`, "", message].join("\n"),
    }),
  });
  return Response.json({ ok: res.ok }, { status: res.ok ? 200 : 502 });
}
