import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { SignOutButton } from "@clerk/nextjs";
import { requireApprovedHost } from "@/lib/server/host-auth";
import { DashboardClient } from "@/components/dashboard/DashboardClient";
import { HostSetupNotice } from "@/components/dashboard/HostSetupNotice";

export const instant = false;

export const metadata: Metadata = {
  title: "Host RSVP Dashboard",
  robots: { index: false, follow: false },
};

export default async function ClientDashboardPage() {
  const hostAuth = await requireApprovedHost();

  if (hostAuth.status === "unconfigured") {
    return <HostSetupNotice />;
  }

  if (hostAuth.status === "unauthenticated") {
    redirect("/client/sign-in");
  }

  if (hostAuth.status === "forbidden") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-maroon-950 via-maroon-900 to-maroon-950 px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-gold-500/50 bg-[#faf4e8] p-8 text-center text-ink-900 shadow-2xl">
          <h1 className="font-display text-2xl font-semibold text-maroon-950">
            Access Restricted
          </h1>
          <p className="mt-2 text-sm text-ink-700">
            The signed-in account ({hostAuth.email || "unknown"}) is not
            authorized as the approved wedding host.
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <SignOutButton redirectUrl="/client/sign-in">
              <button
                type="button"
                className="w-full rounded-xl bg-maroon-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-maroon-800"
              >
                Sign Out
              </button>
            </SignOutButton>
            <Link
              href="/"
              className="text-xs text-maroon-900 underline underline-offset-4"
            >
              Return to Public Invitation
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <DashboardClient hostEmail={hostAuth.email} />;
}
