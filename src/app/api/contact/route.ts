import { NextResponse } from "next/server";

const apiBase = (process.env.DOCELIX_API_URL || process.env.NEXT_PUBLIC_DOCELIX_API_URL || (process.env.NODE_ENV === "development" ? "http://127.0.0.1:3001/api" : "https://main.docelix.at/api")).replace(/\/$/, "");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: any;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const firstName = String(body.firstName || "").trim();
  const lastName = String(body.lastName || "").trim();
  const email = String(body.email || "").trim();
  const company = String(body.company || "").trim();
  const teamSize = String(body.teamSize || "").trim();
  const message = String(body.message || "").trim();
  const consent = body.consent === "on" || body.consent === true;

  if (!firstName || firstName.length > 100 || !lastName || lastName.length > 100 ||
      !emailPattern.test(email) || email.length > 254 || !company || company.length > 160 ||
      teamSize.length > 40 || message.length > 5000 || !consent) {
    return NextResponse.json({ ok: false, error: "Please check the required fields and consent." }, { status: 400 });
  }

  try {
    const response = await fetch(`${apiBase}/public/demo-request`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        first_name: firstName,
        last_name: lastName,
        email,
        company,
        team_size: teamSize || null,
        message: message || null,
        gdpr_policy_accepted: true,
      }),
      cache: "no-store",
    });
    const responseText = await response.text();
    let result: Record<string, unknown>;
    try {
      result = JSON.parse(responseText);
    } catch {
      return NextResponse.json({ ok: false, error: `Demo backend returned a non-JSON response (HTTP ${response.status}). Check the server-side DOCELIX_API_URL.` }, { status: 502 });
    }
    return NextResponse.json({ ok: response.ok, ...result }, { status: response.status });
  } catch {
    const error = process.env.NODE_ENV === "development"
      ? `Cannot reach the local demo backend at ${apiBase}. Start the Express API on port 3001 or set DOCELIX_API_URL.`
      : "The demo service is temporarily unavailable.";
    return NextResponse.json({ ok: false, error }, { status: 502 });
  }
}
