import { NextResponse } from "next/server";
import { requireApprovedHost } from "@/lib/server/host-auth";
import { guestRepository } from "@/lib/server/guest-repository";

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ guestId: string }> }
) {
  const hostAuth = await requireApprovedHost();
  if (hostAuth.status === "unconfigured") {
    return NextResponse.json(
      { error: "Host authentication is not configured yet." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
  if (hostAuth.status === "unauthenticated") {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }
  if (hostAuth.status === "forbidden") {
    return NextResponse.json(
      { error: "Forbidden: account is not an approved host." },
      { status: 403, headers: { "Cache-Control": "no-store" } }
    );
  }

  const { guestId } = await context.params;
  const trimmedGuestId = (guestId || "").trim();
  if (!trimmedGuestId) {
    return NextResponse.json(
      { error: "Guest ID is required." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const deleted = await guestRepository.deleteGuest(trimmedGuestId);
    if (!deleted) {
      return NextResponse.json(
        { error: "Guest record was not found or has already been deleted." },
        { status: 404, headers: { "Cache-Control": "no-store" } }
      );
    }

    return NextResponse.json(
      { ok: true, deletedGuestId: trimmedGuestId },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error(
      "Guest deletion failed:",
      err instanceof Error ? err.message : "unknown error"
    );
    return NextResponse.json(
      { error: "Database error while deleting guest record. Please try again." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
}

export async function PATCH(
  _request: Request,
  context: { params: Promise<{ guestId: string }> }
) {
  const hostAuth = await requireApprovedHost();
  if (hostAuth.status === "unconfigured") {
    return NextResponse.json(
      { error: "Host authentication is not configured yet." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
  if (hostAuth.status === "unauthenticated") {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }
  if (hostAuth.status === "forbidden") {
    return NextResponse.json(
      { error: "Forbidden: account is not an approved host." },
      { status: 403, headers: { "Cache-Control": "no-store" } }
    );
  }

  const { guestId } = await context.params;
  const trimmedGuestId = (guestId || "").trim();
  if (!trimmedGuestId) {
    return NextResponse.json(
      { error: "Guest ID is required." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const restored = await guestRepository.restoreGuest(trimmedGuestId);
    if (!restored) {
      return NextResponse.json(
        { error: "Deleted guest record was not found or is already active." },
        { status: 404, headers: { "Cache-Control": "no-store" } }
      );
    }

    return NextResponse.json(
      { ok: true, restoredGuestId: trimmedGuestId },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error(
      "Guest restoration failed:",
      err instanceof Error ? err.message : "unknown error"
    );
    return NextResponse.json(
      { error: "Database error while restoring guest record. Please try again." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
}
