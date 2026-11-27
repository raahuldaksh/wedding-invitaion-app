import { NextResponse } from "next/server";
import { requireApprovedHost } from "@/lib/server/host-auth";
import { guestRepository } from "@/lib/server/guest-repository";

function csvCell(value: string | null | undefined): string {
  const raw = value ?? "";
  // Prevent CSV formula injection in spreadsheet tools
  const safe = /^[=+\-@]/.test(raw) ? `'${raw}` : raw;
  return `"${safe.replace(/"/g, '""')}"`;
}

export async function GET() {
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
      { error: "Forbidden" },
      { status: 403, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const records = await guestRepository.exportAllGuests();
    const header = [
      "Guest ID",
      "Guest Name",
      "Phone",
      "Family Side",
      "Status",
      "Updated At",
    ].join(",");

    const rows = records.map((r) =>
      [
        csvCell(r.guestId),
        csvCell(r.guestName),
        csvCell(r.phone),
        csvCell(r.side),
        csvCell(r.rsvpStatus),
        csvCell(r.updatedAt),
      ].join(",")
    );

    const csv = [header, ...rows].join("\r\n");

    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="wedding-rsvps.csv"',
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error(
      "CSV export failed:",
      err instanceof Error ? err.message : "unknown error"
    );
    return NextResponse.json(
      { error: "Database connection unavailable." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
}
