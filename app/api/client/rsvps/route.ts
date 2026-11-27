import { NextResponse } from "next/server";
import { requireApprovedHost } from "@/lib/server/host-auth";
import {
  guestRepository,
  type GuestRsvpStatus,
} from "@/lib/server/guest-repository";

export async function GET(request: Request) {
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

  const url = new URL(request.url);
  const page = Math.max(1, Number(url.searchParams.get("page") || "1") || 1);
  const search = url.searchParams.get("search")?.trim() || "";
  const rawStatus = url.searchParams.get("status") || "all";
  const allowedStatuses = new Set([
    "all",
    "pending",
    "attending",
    "not_attending",
    "skipped",
  ]);
  const status = (allowedStatuses.has(rawStatus) ? rawStatus : "all") as
    | "all"
    | GuestRsvpStatus;

  const rawSide = url.searchParams.get("side") || "all";
  const side = (rawSide === "bride" || rawSide === "groom" ? rawSide : "all") as
    | "all"
    | "bride"
    | "groom";

  const rawView = url.searchParams.get("view") || "active";
  const view = (rawView === "deleted" ? "deleted" : "active") as
    | "active"
    | "deleted";

  try {
    const result = await guestRepository.queryDashboard({
      page,
      limit: 20,
      search,
      status,
      side,
      view,
    });

    return NextResponse.json(result, {
      status: 200,
      headers: { "Cache-Control": "no-store" },
    });
  } catch (err) {
    console.error(
      "Dashboard read failed:",
      err instanceof Error ? err.message : "unknown error"
    );
    return NextResponse.json(
      { error: "Database connection unavailable." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
}
