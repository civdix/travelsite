import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const message = String(body?.message ?? "").trim();
    const phone = String(body?.phone ?? "").trim();
    const travelDates = String(body?.travelDates ?? "").trim();

    if (!name || name.length < 2) {
      return NextResponse.json(
        { error: "Please enter your name." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!message || message.length < 10) {
      return NextResponse.json(
        { error: "Please include at least a brief note about your trip." },
        { status: 400 }
      );
    }

    // Optional server-only webhook integration (NEVER prefixed with NEXT_PUBLIC_)
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          travelDates,
          message,
          submittedAt: new Date().toISOString(),
        }),
      }).catch(() => null);
    }

    return NextResponse.json(
      {
        ok: true,
        message:
          "Radhe Radhe! Thank you for reaching out. Your inquiry has been recorded—our travel desk will respond soon.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload. Please try again." },
      { status: 400 }
    );
  }
}
