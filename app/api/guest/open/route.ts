import { NextResponse } from "next/server";
import { guestRepository } from "@/lib/server/guest-repository";
import { checkRateLimit, getClientIp } from "@/lib/server/rate-limit";
import { GuestOpenSchema } from "@/lib/server/validation";
import { formatGuestName } from "@/lib/client/transliterate-hi";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rl = checkRateLimit(`guest-open:${ip}`, 30, 10 * 60 * 1000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please try again shortly." },
      {
        status: 429,
        headers: {
          "Retry-After": String(rl.retryAfterSeconds),
          "Cache-Control": "no-store",
        },
      }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  const parsed = GuestOpenSchema.safeParse(rawBody);
  if (!parsed.success) {
    const first = parsed.error.issues[0]?.message || "Invalid input.";
    return NextResponse.json(
      { error: first },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const formattedGuestName = formatGuestName(parsed.data.guestName);
    const { record, accessToken } = await guestRepository.openOrCreateGuest(
      formattedGuestName,
      parsed.data.browserToken
    );

    return NextResponse.json(
      {
        ok: true,
        guestId: record.guestId,
        guestName: record.guestName,
        rsvpStatus: record.rsvpStatus,
        guestAccessToken: accessToken,
      },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error(
      "Guest open failed:",
      err instanceof Error ? err.message : "unknown error"
    );
    return NextResponse.json(
      { error: "Unable to assign Invitation ID right now. Please try again." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
}
