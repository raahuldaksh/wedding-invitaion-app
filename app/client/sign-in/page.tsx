import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { SignIn } from "@clerk/nextjs";
import { requireApprovedHost } from "@/lib/server/host-auth";
import { HostSetupNotice } from "@/components/dashboard/HostSetupNotice";
import { ShriGaneshMotif } from "@/components/invitation/WeddingMotifs";

export const instant = false;

export const metadata: Metadata = {
  title: "Host Sign In",
  robots: { index: false, follow: false },
};

export default async function ClientSignInPage() {
  const hostAuth = await requireApprovedHost();

  if (hostAuth.status === "unconfigured") {
    return <HostSetupNotice />;
  }

  if (hostAuth.status === "authorized") {
    redirect("/client/dashboard");
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-maroon-950 via-maroon-900 to-maroon-950 px-4 py-12 text-cream-50">
      <div className="mb-6 text-center">
        <div className="flex justify-center text-gold-400">
          <ShriGaneshMotif className="h-9 w-9" />
        </div>
        <h1 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-white">
          Host Portal
        </h1>
        <p className="mt-1 text-xs text-cream-200/80">
          Invite-only access for approved wedding hosts
        </p>
      </div>

      <SignIn
        routing="hash"
        forceRedirectUrl="/client/dashboard"
        appearance={{
          elements: {
            rootBox: "w-full max-w-md flex justify-center",
            card: "rounded-3xl border border-gold-500/50 bg-[#faf4e8] shadow-2xl",
            headerTitle: "font-display text-maroon-950",
            headerSubtitle: "text-ink-700",
            formButtonPrimary:
              "bg-maroon-900 hover:bg-maroon-800 text-white rounded-xl",
            footerAction: "hidden",
          },
        }}
      />

      <div className="mt-6">
        <Link
          href="/"
          className="text-xs text-gold-400/90 hover:text-gold-400 underline underline-offset-4"
        >
          Return to Public Invitation
        </Link>
      </div>
    </div>
  );
}
