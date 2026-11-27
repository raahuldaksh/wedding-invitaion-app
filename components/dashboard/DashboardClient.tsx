"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { SignOutButton } from "@clerk/nextjs";
import {
  AlertTriangle,
  Download,
  ExternalLink,
  LogOut,
  MapPin,
  RefreshCw,
  RotateCcw,
  Search,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { WEDDING_CONTENT } from "@/content/wedding";

type GuestRsvpStatus = "pending" | "attending" | "not_attending" | "skipped";
type SideFilter = "all" | "bride" | "groom";
type DashboardViewMode = "active" | "deleted";

interface RsvpRecord {
  id: string;
  guestId: string;
  guestName: string;
  phone: string | null;
  side: "bride" | "groom" | null;
  rsvpStatus: GuestRsvpStatus;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

interface DashboardResponse {
  summary: {
    attendingCount: number;
    notAttendingCount: number;
    skippedCount: number;
    pendingCount: number;
    brideSideCount: number;
    groomSideCount: number;
    totalActiveCount: number;
    deletedCount: number;
    totalResponded: number;
    updatedAt: string;
  };
  pagination: {
    page: number;
    limit: number;
    totalPages: number;
  };
  records: RsvpRecord[];
}

function StatusBadge({ status }: { status: GuestRsvpStatus }) {
  if (status === "attending") {
    return (
      <span className="inline-block rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-900">
        Attending
      </span>
    );
  }
  if (status === "not_attending") {
    return (
      <span className="inline-block rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-900">
        Unable to attend
      </span>
    );
  }
  if (status === "skipped") {
    return (
      <span className="inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-800">
        Skipped
      </span>
    );
  }
  return (
    <span className="inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-900">
      No response yet
    </span>
  );
}

export function DashboardClient({ hostEmail }: { hostEmail: string }) {
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | GuestRsvpStatus>("all");
  const [sideFilter, setSideFilter] = useState<SideFilter>("all");
  const [viewMode, setViewMode] = useState<DashboardViewMode>("active");
  const [data, setData] = useState<DashboardResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<RsvpRecord | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [restoreTarget, setRestoreTarget] = useState<RsvpRecord | null>(null);
  const [restoring, setRestoring] = useState(false);
  const [notice, setNotice] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const fetchPage = useCallback(
    async (
      targetPage: number,
      targetSearch: string,
      targetStatus: "all" | GuestRsvpStatus,
      targetSide: SideFilter,
      targetView: DashboardViewMode
    ) => {
      try {
        const params = new URLSearchParams({
          page: String(targetPage),
          status: targetStatus,
          side: targetSide,
          view: targetView,
        });
        if (targetSearch.trim()) {
          params.set("search", targetSearch.trim());
        }

        const res = await fetch(`/api/client/rsvps?${params.toString()}`, {
          cache: "no-store",
        });
        if (res.status === 401 || res.status === 403) {
          router.push("/client/sign-in");
          return;
        }
        const json = await res.json();
        if (!res.ok) {
          setError(json?.error || "Unable to load RSVP records.");
          setLoading(false);
          return;
        }
        setError("");
        setData(json as DashboardResponse);
      } catch {
        setError("Network error while loading dashboard.");
      } finally {
        setLoading(false);
      }
    },
    [router]
  );

  useEffect(() => {
    let active = true;
    const timer = window.setTimeout(() => {
      if (active) {
        void fetchPage(page, search, statusFilter, sideFilter, viewMode);
      }
    }, 180);
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [page, search, statusFilter, sideFilter, viewMode, fetchPage]);

  const loadData = (targetPage: number) => {
    setLoading(true);
    setError("");
    void fetchPage(targetPage, search, statusFilter, sideFilter, viewMode);
  };

  const selectAllGuests = () => {
    setViewMode("active");
    setStatusFilter("all");
    setSideFilter("all");
    setPage(1);
  };

  const selectStatusCategory = (nextStatus: GuestRsvpStatus) => {
    setViewMode("active");
    setStatusFilter(nextStatus);
    setSideFilter("all");
    setPage(1);
  };

  const selectSideCategory = (nextSide: "bride" | "groom") => {
    setViewMode("active");
    setSideFilter(nextSide);
    setStatusFilter("all");
    setPage(1);
  };

  const handleDeleteGuest = async () => {
    if (!deleteTarget || deleting) return;
    setDeleting(true);
    setNotice(null);

    try {
      const res = await fetch(
        `/api/client/rsvps/${encodeURIComponent(deleteTarget.guestId)}`,
        {
          method: "DELETE",
          cache: "no-store",
        }
      );

      if (res.status === 401 || res.status === 403) {
        router.push("/client/sign-in");
        return;
      }

      const json = await res.json().catch(() => null);
      if (!res.ok) {
        setNotice({
          type: "error",
          message:
            json?.error || "Unable to delete guest record. Please try again.",
        });
        setDeleteTarget(null);
        return;
      }

      const deletedName = deleteTarget.guestName;
      const deletedId = deleteTarget.guestId;
      setDeleteTarget(null);
      setNotice({
        type: "success",
        message: `Moved ${deletedName} (${deletedId}) to Deleted Guests.`,
      });

      const nextPage =
        data && data.records.length === 1 && page > 1 ? page - 1 : page;
      if (nextPage !== page) {
        setPage(nextPage);
      } else {
        await fetchPage(nextPage, search, statusFilter, sideFilter, viewMode);
      }
    } catch {
      setNotice({
        type: "error",
        message: "Network error while deleting guest record. Please try again.",
      });
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  };

  const handleRestoreGuest = async () => {
    if (!restoreTarget || restoring) return;
    setRestoring(true);
    setNotice(null);

    try {
      const res = await fetch(
        `/api/client/rsvps/${encodeURIComponent(restoreTarget.guestId)}`,
        {
          method: "PATCH",
          cache: "no-store",
        }
      );

      if (res.status === 401 || res.status === 403) {
        router.push("/client/sign-in");
        return;
      }

      const json = await res.json().catch(() => null);
      if (!res.ok) {
        setNotice({
          type: "error",
          message:
            json?.error || "Unable to restore guest record. Please try again.",
        });
        setRestoreTarget(null);
        return;
      }

      const restoredName = restoreTarget.guestName;
      const restoredId = restoreTarget.guestId;
      setRestoreTarget(null);
      setNotice({
        type: "success",
        message: `Restored ${restoredName} (${restoredId}) back to Active Guests.`,
      });

      const nextPage =
        data && data.records.length === 1 && page > 1 ? page - 1 : page;
      if (nextPage !== page) {
        setPage(nextPage);
      } else {
        await fetchPage(nextPage, search, statusFilter, sideFilter, viewMode);
      }
    } catch {
      setNotice({
        type: "error",
        message: "Network error while restoring guest record. Please try again.",
      });
      setRestoreTarget(null);
    } finally {
      setRestoring(false);
    }
  };

  return (
    <div className="min-h-screen bg-cream-100/60 text-ink-900">
      <header className="border-b border-gold-500/30 bg-maroon-950 text-cream-50">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div>
            <h1 className="font-display text-lg sm:text-xl font-bold text-gold-400">
              Host Guest-Response Dashboard
            </h1>
            <p className="text-xs text-cream-200/80">
              Signed in as {hostEmail}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="text-xs text-cream-200 hover:text-gold-400 underline"
            >
              Public Site
            </Link>
            <SignOutButton redirectUrl="/client/sign-in">
              <button
                type="button"
                className="inline-flex items-center gap-1.5 rounded-lg border border-gold-500/50 bg-maroon-900 px-3 py-1.5 text-xs font-medium text-cream-50 hover:bg-maroon-800"
              >
                <LogOut className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            </SignOutButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        {error ? (
          <div
            role="alert"
            className="mb-6 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-900"
          >
            {error}
          </div>
        ) : null}

        {/* Clickable Response Category Totals + All Guests */}
        <section
          aria-label="Response Categories"
          className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7"
        >
          <button
            type="button"
            onClick={selectAllGuests}
            aria-pressed={
              viewMode === "active" &&
              statusFilter === "all" &&
              sideFilter === "all"
            }
            className={`col-span-2 sm:col-span-1 rounded-xl border p-4 text-left transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-maroon-800 ${
              viewMode === "active" &&
              statusFilter === "all" &&
              sideFilter === "all"
                ? "border-maroon-800 bg-maroon-50/60 ring-2 ring-maroon-800/80 shadow-sm"
                : "border-gold-500/40 bg-white hover:border-maroon-700/60 hover:bg-cream-50"
            }`}
          >
            <div className="flex items-center justify-between gap-1">
              <p className="text-xs font-semibold text-maroon-950">All Guests</p>
              {viewMode === "active" &&
              statusFilter === "all" &&
              sideFilter === "all" ? (
                <span className="h-2 w-2 rounded-full bg-maroon-800" />
              ) : null}
            </div>
            <p className="mt-1 font-display text-2xl font-bold text-maroon-950">
              {data ? data.summary.totalActiveCount : "—"}
            </p>
          </button>

          <button
            type="button"
            onClick={() => selectStatusCategory("attending")}
            aria-pressed={
              viewMode === "active" &&
              statusFilter === "attending" &&
              sideFilter === "all"
            }
            className={`rounded-xl border p-4 text-left transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-maroon-800 ${
              viewMode === "active" &&
              statusFilter === "attending" &&
              sideFilter === "all"
                ? "border-emerald-700 bg-emerald-50/70 ring-2 ring-emerald-700/80 shadow-sm"
                : "border-gold-500/40 bg-white hover:border-emerald-600/60 hover:bg-cream-50"
            }`}
          >
            <div className="flex items-center justify-between gap-1">
              <p className="text-xs font-medium text-ink-700">Attending</p>
              {viewMode === "active" &&
              statusFilter === "attending" &&
              sideFilter === "all" ? (
                <span className="h-2 w-2 rounded-full bg-emerald-700" />
              ) : null}
            </div>
            <p className="mt-1 font-display text-2xl font-bold text-emerald-800">
              {data ? data.summary.attendingCount : "—"}
            </p>
          </button>

          <button
            type="button"
            onClick={() => selectStatusCategory("not_attending")}
            aria-pressed={
              viewMode === "active" &&
              statusFilter === "not_attending" &&
              sideFilter === "all"
            }
            className={`rounded-xl border p-4 text-left transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-maroon-800 ${
              viewMode === "active" &&
              statusFilter === "not_attending" &&
              sideFilter === "all"
                ? "border-maroon-800 bg-red-50/60 ring-2 ring-maroon-800/80 shadow-sm"
                : "border-gold-500/40 bg-white hover:border-maroon-700/60 hover:bg-cream-50"
            }`}
          >
            <div className="flex items-center justify-between gap-1">
              <p className="text-xs font-medium text-ink-700">Unable to attend</p>
              {viewMode === "active" &&
              statusFilter === "not_attending" &&
              sideFilter === "all" ? (
                <span className="h-2 w-2 rounded-full bg-maroon-800" />
              ) : null}
            </div>
            <p className="mt-1 font-display text-2xl font-bold text-maroon-800">
              {data ? data.summary.notAttendingCount : "—"}
            </p>
          </button>

          <button
            type="button"
            onClick={() => selectStatusCategory("skipped")}
            aria-pressed={
              viewMode === "active" &&
              statusFilter === "skipped" &&
              sideFilter === "all"
            }
            className={`rounded-xl border p-4 text-left transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-maroon-800 ${
              viewMode === "active" &&
              statusFilter === "skipped" &&
              sideFilter === "all"
                ? "border-slate-700 bg-slate-100/80 ring-2 ring-slate-700/80 shadow-sm"
                : "border-gold-500/40 bg-white hover:border-slate-500/60 hover:bg-cream-50"
            }`}
          >
            <div className="flex items-center justify-between gap-1">
              <p className="text-xs font-medium text-ink-700">Skipped</p>
              {viewMode === "active" &&
              statusFilter === "skipped" &&
              sideFilter === "all" ? (
                <span className="h-2 w-2 rounded-full bg-slate-700" />
              ) : null}
            </div>
            <p className="mt-1 font-display text-2xl font-bold text-slate-700">
              {data ? data.summary.skippedCount : "—"}
            </p>
          </button>

          <button
            type="button"
            onClick={() => selectStatusCategory("pending")}
            aria-pressed={
              viewMode === "active" &&
              statusFilter === "pending" &&
              sideFilter === "all"
            }
            className={`rounded-xl border p-4 text-left transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-maroon-800 ${
              viewMode === "active" &&
              statusFilter === "pending" &&
              sideFilter === "all"
                ? "border-amber-700 bg-amber-50/70 ring-2 ring-amber-700/80 shadow-sm"
                : "border-gold-500/40 bg-white hover:border-amber-600/60 hover:bg-cream-50"
            }`}
          >
            <div className="flex items-center justify-between gap-1">
              <p className="text-xs font-medium text-ink-700">No response yet</p>
              {viewMode === "active" &&
              statusFilter === "pending" &&
              sideFilter === "all" ? (
                <span className="h-2 w-2 rounded-full bg-amber-700" />
              ) : null}
            </div>
            <p className="mt-1 font-display text-2xl font-bold text-amber-700">
              {data ? data.summary.pendingCount : "—"}
            </p>
          </button>

          <button
            type="button"
            onClick={() => selectSideCategory("groom")}
            aria-pressed={viewMode === "active" && sideFilter === "groom"}
            className={`rounded-xl border p-4 text-left transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-maroon-800 ${
              viewMode === "active" && sideFilter === "groom"
                ? "border-maroon-800 bg-maroon-50/60 ring-2 ring-maroon-800/80 shadow-sm"
                : "border-gold-500/40 bg-white hover:border-maroon-700/60 hover:bg-cream-50"
            }`}
          >
            <div className="flex items-center justify-between gap-1">
              <p className="text-xs font-medium text-ink-700">Groom Side</p>
              {viewMode === "active" && sideFilter === "groom" ? (
                <span className="h-2 w-2 rounded-full bg-maroon-800" />
              ) : null}
            </div>
            <p className="mt-1 font-display text-2xl font-bold text-ink-900">
              {data ? data.summary.groomSideCount : "—"}
            </p>
          </button>

          <button
            type="button"
            onClick={() => selectSideCategory("bride")}
            aria-pressed={viewMode === "active" && sideFilter === "bride"}
            className={`rounded-xl border p-4 text-left transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-maroon-800 ${
              viewMode === "active" && sideFilter === "bride"
                ? "border-maroon-800 bg-maroon-50/60 ring-2 ring-maroon-800/80 shadow-sm"
                : "border-gold-500/40 bg-white hover:border-maroon-700/60 hover:bg-cream-50"
            }`}
          >
            <div className="flex items-center justify-between gap-1">
              <p className="text-xs font-medium text-ink-700">Bride Side</p>
              {viewMode === "active" && sideFilter === "bride" ? (
                <span className="h-2 w-2 rounded-full bg-maroon-800" />
              ) : null}
            </div>
            <p className="mt-1 font-display text-2xl font-bold text-ink-900">
              {data ? data.summary.brideSideCount : "—"}
            </p>
          </button>
        </section>

        {/* Confirmed Locations Reference */}
        <section
          aria-label="Confirmed Locations"
          className="mt-4 grid gap-3 sm:grid-cols-2"
        >
          <div className="rounded-xl border border-gold-500/35 bg-white p-3.5 text-xs flex items-start justify-between gap-3">
            <div>
              <p className="font-semibold text-maroon-900">
                {WEDDING_CONTENT.locations.venue.name.en}
              </p>
              <p className="mt-0.5 text-ink-700">
                {WEDDING_CONTENT.locations.venue.address.en}
              </p>
              <p className="mt-1 font-mono text-[11px] text-gold-700">
                {WEDDING_CONTENT.locations.venue.coordinates}
              </p>
            </div>
            <a
              href={WEDDING_CONTENT.locations.venue.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-1 rounded-lg border border-gold-500/50 px-2.5 py-1.5 font-semibold text-maroon-900 hover:bg-cream-100"
            >
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Map</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>

          <div className="rounded-xl border border-gold-500/35 bg-white p-3.5 text-xs flex items-start justify-between gap-3">
            <div>
              <p className="font-semibold text-maroon-900">
                {WEDDING_CONTENT.locations.groomResidence.name.en}
              </p>
              <p className="mt-0.5 text-ink-700">
                {WEDDING_CONTENT.locations.groomResidence.address.en}
              </p>
              <p className="mt-1 font-mono text-[11px] text-gold-700">
                {WEDDING_CONTENT.locations.groomResidence.coordinates}
              </p>
            </div>
            <div className="shrink-0 flex flex-col gap-1.5">
              <a
                href={WEDDING_CONTENT.locations.groomResidence.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-gold-500/50 px-2.5 py-1 font-semibold text-maroon-900 hover:bg-cream-100"
              >
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Map</span>
              </a>
              <a
                href={WEDDING_CONTENT.locations.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg bg-maroon-900 px-2.5 py-1 font-semibold text-white hover:bg-maroon-800"
              >
                <span>Route</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* Active Guests / Deleted Guests Tabs */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-b border-gold-500/30 pb-3">
          <div className="inline-flex rounded-xl border border-gold-500/40 bg-white p-1">
            <button
              type="button"
              onClick={() => {
                setViewMode("active");
                setPage(1);
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === "active"
                  ? "bg-maroon-900 text-white"
                  : "text-ink-700 hover:bg-cream-100"
              }`}
            >
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Active Guests</span>
              <span
                className={`ml-0.5 rounded-full px-1.5 py-0.5 text-[10px] ${
                  viewMode === "active"
                    ? "bg-maroon-800 text-gold-300"
                    : "bg-cream-100 text-maroon-900"
                }`}
              >
                {data ? data.summary.totalActiveCount : "—"}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setViewMode("deleted");
                setStatusFilter("all");
                setSideFilter("all");
                setPage(1);
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === "deleted"
                  ? "bg-maroon-900 text-white"
                  : "text-ink-700 hover:bg-cream-100"
              }`}
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Deleted Guests</span>
              <span
                className={`ml-0.5 rounded-full px-1.5 py-0.5 text-[10px] ${
                  viewMode === "deleted"
                    ? "bg-maroon-800 text-gold-300"
                    : "bg-cream-100 text-maroon-900"
                }`}
              >
                {data ? data.summary.deletedCount : "—"}
              </span>
            </button>
          </div>

          {viewMode === "active" &&
          (statusFilter !== "all" || sideFilter !== "all") ? (
            <div className="flex items-center gap-2 text-xs">
              <span className="rounded-full bg-maroon-900/10 px-3 py-1 font-medium text-maroon-900">
                Filtered:{" "}
                {sideFilter !== "all"
                  ? `${sideFilter === "groom" ? "Groom" : "Bride"} Side`
                  : ""}
                {sideFilter !== "all" && statusFilter !== "all" ? " · " : ""}
                {statusFilter !== "all"
                  ? statusFilter === "not_attending"
                    ? "Unable to attend"
                    : statusFilter === "pending"
                    ? "No response yet"
                    : statusFilter.charAt(0).toUpperCase() + statusFilter.slice(1)
                  : ""}
              </span>
              <button
                type="button"
                onClick={selectAllGuests}
                className="font-semibold text-maroon-800 underline hover:text-maroon-950 cursor-pointer"
              >
                Show All Guests
              </button>
            </div>
          ) : null}
        </div>

        {/* Search, Filter & CSV Export Controls */}
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative flex-1 max-w-sm">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-700/60"
                aria-hidden="true"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => {
                  setPage(1);
                  setSearch(e.target.value);
                }}
                placeholder="Search by Guest ID, name, or phone..."
                aria-label="Search by Guest ID, name, or phone"
                className="w-full rounded-lg border border-gold-500/50 bg-white py-2 pl-9 pr-3 text-xs text-ink-900 placeholder:text-ink-700/50 focus:border-maroon-800 focus:outline-none"
              />
            </div>

            {viewMode === "active" ? (
              <select
                value={statusFilter}
                onChange={(e) => {
                  setPage(1);
                  setStatusFilter(e.target.value as "all" | GuestRsvpStatus);
                }}
                aria-label="Filter by response category"
                className="rounded-lg border border-gold-500/50 bg-white px-3 py-2 text-xs font-medium text-ink-900 focus:border-maroon-800 focus:outline-none"
              >
                <option value="all">All Categories</option>
                <option value="attending">Attending</option>
                <option value="not_attending">Unable to attend</option>
                <option value="skipped">Skipped</option>
                <option value="pending">No response yet</option>
              </select>
            ) : null}
          </div>

          <div className="flex items-center justify-between gap-2.5 sm:justify-end">
            <a
              href="/api/client/export"
              className="inline-flex items-center gap-1.5 rounded-lg bg-maroon-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-maroon-800"
            >
              <Download className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
              <span>Export CSV</span>
            </a>

            <button
              type="button"
              onClick={() => loadData(page)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-gold-500/50 bg-white px-3 py-2 text-xs font-medium text-maroon-900 hover:bg-cream-100 disabled:opacity-60"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Refresh</span>
            </button>
          </div>
        </div>

        {/* Deletion Feedback Notice */}
        {notice ? (
          <div
            role="status"
            className={`mt-4 flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-xs font-medium ${
              notice.type === "success"
                ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                : "border-red-300 bg-red-50 text-red-900"
            }`}
          >
            <span>{notice.message}</span>
            <button
              type="button"
              onClick={() => setNotice(null)}
              aria-label="Dismiss message"
              className="rounded p-1 hover:bg-black/5"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        ) : null}

        {/* Records */}
        <section aria-label="Guest Records" className="mt-4">
          {loading && !data ? (
            <div className="rounded-xl border border-gold-500/30 bg-white p-8 text-center text-sm text-ink-700">
              Loading guest records...
            </div>
          ) : data && data.records.length === 0 ? (
            <div className="rounded-xl border border-gold-500/30 bg-white p-8 text-center text-sm text-ink-700">
              {viewMode === "deleted"
                ? "No deleted guests found."
                : "No matching guest records found."}
            </div>
          ) : data ? (
            <>
              {/* Mobile stacked cards */}
              <div className="space-y-3 sm:hidden">
                {data.records.map((rec) => (
                  <div
                    key={rec.id}
                    className="rounded-xl border border-gold-500/40 bg-white p-4 text-sm"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-maroon-900">
                        {rec.guestId}
                      </span>
                      <StatusBadge status={rec.rsvpStatus} />
                    </div>
                    <p className="mt-1.5 font-semibold text-ink-900">
                      {rec.guestName}
                    </p>
                    {rec.phone ? (
                      <p className="mt-0.5 text-xs text-ink-700">{rec.phone}</p>
                    ) : null}
                    <div className="mt-2 flex items-center justify-between text-xs text-ink-700">
                      <span className="capitalize">
                        {rec.side ? `${rec.side} side` : "Side not set"}
                      </span>
                      <span>
                        {viewMode === "deleted" && rec.deletedAt
                          ? `Deleted: ${new Date(rec.deletedAt).toLocaleString()}`
                          : new Date(rec.updatedAt).toLocaleString()}
                      </span>
                    </div>
                    <div className="mt-3 flex justify-end border-t border-gold-500/15 pt-2.5">
                      {viewMode === "deleted" ? (
                        <button
                          type="button"
                          onClick={() => setRestoreTarget(rec)}
                          aria-label={`Restore ${rec.guestName} (${rec.guestId})`}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100"
                        >
                          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Restore</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(rec)}
                          aria-label={`Delete ${rec.guestName} (${rec.guestId})`}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50/70 px-3 py-1.5 text-xs font-semibold text-red-800 hover:bg-red-100"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Delete</span>
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop table */}
              <div className="hidden sm:block overflow-hidden rounded-xl border border-gold-500/40 bg-white">
                <table className="w-full text-left text-sm">
                  <thead className="bg-cream-100 text-xs uppercase tracking-wider text-maroon-900">
                    <tr>
                      <th className="px-4 py-3">Guest ID</th>
                      <th className="px-4 py-3">Guest Name</th>
                      <th className="px-4 py-3">Phone</th>
                      <th className="px-4 py-3">Side</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3">
                        {viewMode === "deleted" ? "Deleted At" : "Updated"}
                      </th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gold-500/20">
                    {data.records.map((rec) => (
                      <tr key={rec.id} className="hover:bg-cream-50">
                        <td className="px-4 py-3 font-mono text-xs font-semibold text-maroon-900">
                          {rec.guestId}
                        </td>
                        <td className="px-4 py-3 font-medium text-ink-900">
                          {rec.guestName}
                        </td>
                        <td className="px-4 py-3 text-ink-700">
                          {rec.phone || "—"}
                        </td>
                        <td className="px-4 py-3 capitalize text-ink-700">
                          {rec.side || "—"}
                        </td>
                        <td className="px-4 py-3">
                          <StatusBadge status={rec.rsvpStatus} />
                        </td>
                        <td className="px-4 py-3 text-xs text-ink-700">
                          {viewMode === "deleted" && rec.deletedAt
                            ? new Date(rec.deletedAt).toLocaleString()
                            : new Date(rec.updatedAt).toLocaleString()}
                        </td>
                        <td className="px-4 py-3 text-right">
                          {viewMode === "deleted" ? (
                            <button
                              type="button"
                              onClick={() => setRestoreTarget(rec)}
                              title={`Restore ${rec.guestName}`}
                              aria-label={`Restore ${rec.guestName} (${rec.guestId})`}
                              className="inline-flex items-center gap-1 rounded-lg border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-900 transition-colors hover:bg-emerald-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 cursor-pointer"
                            >
                              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Restore</span>
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setDeleteTarget(rec)}
                              title={`Delete ${rec.guestName}`}
                              aria-label={`Delete ${rec.guestName} (${rec.guestId})`}
                              className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50/60 px-2.5 py-1 text-xs font-semibold text-red-800 transition-colors hover:bg-red-100 hover:text-red-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Delete</span>
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {data.pagination.totalPages > 1 ? (
                <div className="mt-4 flex items-center justify-between text-xs text-ink-700">
                  <span>
                    Page {data.pagination.page} of {data.pagination.totalPages}
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      disabled={page <= 1}
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      className="rounded border border-gold-500/50 bg-white px-3 py-1 disabled:opacity-50"
                    >
                      Previous
                    </button>
                    <button
                      type="button"
                      disabled={page >= data.pagination.totalPages}
                      onClick={() => setPage((p) => p + 1)}
                      className="rounded border border-gold-500/50 bg-white px-3 py-1 disabled:opacity-50"
                    >
                      Next
                    </button>
                  </div>
                </div>
              ) : null}
            </>
          ) : null}
        </section>
      </main>

      {/* Delete Confirmation Dialog */}
      {deleteTarget ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-guest-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-md rounded-2xl border border-gold-500/40 bg-white p-6 shadow-xl">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-700">
                <AlertTriangle className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2
                  id="delete-guest-dialog-title"
                  className="font-display text-base font-bold text-maroon-950"
                >
                  Move Guest to Deleted Guests?
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-700">
                  Deleting removes this guest&apos;s invitation and associated RSVP
                  response from the active guest list and moves it to Deleted
                  Guests, where you can restore it later if needed.
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-gold-500/30 bg-cream-50 px-4 py-3 text-xs">
              <p className="font-semibold text-ink-900">
                {deleteTarget.guestName}
              </p>
              <p className="mt-0.5 font-mono text-maroon-900">
                Guest ID: {deleteTarget.guestId}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                disabled={deleting}
                className="rounded-lg border border-gold-500/50 bg-white px-4 py-2 text-xs font-semibold text-ink-900 hover:bg-cream-100 disabled:opacity-60"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => void handleDeleteGuest()}
                disabled={deleting}
                className="inline-flex items-center gap-1.5 rounded-lg bg-red-700 px-4 py-2 text-xs font-semibold text-white hover:bg-red-800 disabled:opacity-60"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{deleting ? "Deleting..." : "Delete Guest"}</span>
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {/* Restore Confirmation Dialog */}
      {restoreTarget ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="restore-guest-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-md rounded-2xl border border-gold-500/40 bg-white p-6 shadow-xl">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <RotateCcw className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2
                  id="restore-guest-dialog-title"
                  className="font-display text-base font-bold text-maroon-950"
                >
                  Restore Guest to Active List?
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-700">
                  Restoring returns this guest&apos;s invitation and existing RSVP
                  status back to the active guest list and summary counts.
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-gold-500/30 bg-cream-50 px-4 py-3 text-xs space-y-1">
              <p className="font-semibold text-ink-900">
                {restoreTarget.guestName}
              </p>
              <p className="font-mono text-maroon-900">
                Guest ID: {restoreTarget.guestId}
              </p>
              <div className="pt-1">
                <StatusBadge status={restoreTarget.rsvpStatus} />
              </div>
            </div>

            <div className="mt-5 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setRestoreTarget(null)}
                disabled={restoring}
                className="rounded-lg border border-gold-500/50 bg-white px-4 py-2 text-xs font-semibold text-ink-900 hover:bg-cream-100 disabled:opacity-60"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => void handleRestoreGuest()}
                disabled={restoring}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 disabled:opacity-60"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{restoring ? "Restoring..." : "Restore Guest"}</span>
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
