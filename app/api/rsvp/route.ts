import { NextResponse } from "next/server";
import { guestRepository } from "@/lib/server/guest-repository";
import { checkRateLimit, getClientIp } from "@/lib/server/rate-limit";
import { RsvpPayloadSchema } from "@/lib/server/validation";
import { formatGuestName } from "@/lib/client/transliterate-hi";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rl = checkRateLimit(`rsvp:${ip}`, 10, 10 * 60 * 1000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please try again shortly." },
      {
        status: 429,
        headers: { "Retry-After": String(rl.retryAfterSeconds) },
      }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const parsed = RsvpPayloadSchema.safeParse(rawBody);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message || "Invalid RSVP input.";
    return NextResponse.json({ error: firstIssue }, { status: 400 });
  }

  if (parsed.data.response === "skip") {
    try {
      const skippedRecord = await guestRepository.markSkipped(
        parsed.data.browserToken
      );
      return NextResponse.json(
        { ok: true, skipped: true, guestId: skippedRecord?.guestId },
        { status: 200 }
      );
    } catch (err) {
      console.error(
        "RSVP skip persistence failed:",
        err instanceof Error ? err.message : "unknown error"
      );
      return NextResponse.json(
        { error: "Unable to save your response right now. Please try again later." },
        { status: 503 }
      );
    }
  }

  try {
    const formattedGuestName = formatGuestName(parsed.data.guestName);
    const updated = await guestRepository.updateRsvp({
      browserToken: parsed.data.browserToken,
      guestName: formattedGuestName,
      phone: parsed.data.phone,
      side: parsed.data.side,
      response: parsed.data.response,
    });

    return NextResponse.json(
      { ok: true, guestId: updated.guestId },
      { status: 200 }
    );
  } catch (err) {
    console.error(
      "RSVP persistence failed:",
      err instanceof Error ? err.message : "unknown error"
    );
    return NextResponse.json(
      { error: "Unable to save your response right now. Please try again later." },
      { status: 503 }
    );
  }
}
