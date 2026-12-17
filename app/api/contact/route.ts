const rateLimit = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 8;

function clean(value: FormDataEntryValue | null, maxLength: number) {
  return String(value ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, maxLength);
}

export async function POST(request: Request) {
  const form = await request.formData();
  if (clean(form.get("website"), 200)) return Response.json({ message: "Thank you." });

  const forwarded = request.headers.get("cf-connecting-ip") || request.headers.get("x-forwarded-for") || "unknown";
  const now = Date.now();
  const current = rateLimit.get(forwarded);
  if (current && current.resetAt > now && current.count >= MAX_REQUESTS) {
    return Response.json({ message: "Too many inquiries were submitted. Please wait and try again later." }, { status: 429 });
  }
  rateLimit.set(forwarded, current && current.resetAt > now ? { ...current, count: current.count + 1 } : { count: 1, resetAt: now + WINDOW_MS });

  const payload = {
    name: clean(form.get("name"), 120),
    organization: clean(form.get("organization"), 160),
    email: clean(form.get("email"), 160),
    phone: clean(form.get("phone"), 40),
    interest: clean(form.get("interest"), 100),
    message: clean(form.get("message"), 3000),
    consent: clean(form.get("consent"), 40),
  };

  if (!payload.name || !payload.email || !payload.interest || payload.message.length < 15 || payload.consent !== "acknowledged") {
    return Response.json({ message: "Review the required fields and try again." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
    return Response.json({ message: "Enter a valid email address." }, { status: 400 });
  }

  const endpoint = process.env.CONTACT_FORM_ENDPOINT;
  if (!endpoint) return Response.json({ message: "Online inquiry delivery is temporarily unavailable. Please try again later." }, { status: 503 });

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!response.ok) throw new Error("Delivery service rejected the request.");
    return Response.json({ message: "Thank you. Your inquiry has been sent to the Freedom Health Club team." });
  } catch {
    return Response.json({ message: "We could not send your inquiry right now. Please try again later." }, { status: 502 });
  }
}

