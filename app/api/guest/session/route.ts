import { NextResponse } from "next/server";
import { guestRepository } from "@/lib/server/guest-repository";
import { GuestSessionSchema } from "@/lib/server/validation";

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  const parsed = GuestSessionSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid browser token." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const record = await guestRepository.resumeGuest(parsed.data.browserToken);
    if (!record) {
      return NextResponse.json(
        { ok: true, found: false },
        { status: 200, headers: { "Cache-Control": "no-store" } }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        found: true,
        guestId: record.guestId,
        guestName: record.guestName,
        rsvpStatus: record.rsvpStatus,
      },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error(
      "Guest resume failed:",
      err instanceof Error ? err.message : "unknown error"
    );
    return NextResponse.json(
      { error: "Unable to resume invitation session." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
}
