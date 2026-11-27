import React from "react";
import Link from "next/link";
import { ShieldAlert } from "lucide-react";

export function HostSetupNotice({
  missingMongo = false,
}: {
  missingMongo?: boolean;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-maroon-950 via-maroon-900 to-maroon-950 px-4 py-12">
      <div className="w-full max-w-lg rounded-3xl border border-gold-500/50 bg-[#faf4e8] p-7 sm:p-9 text-ink-900 shadow-2xl">
        <div className="flex items-center gap-3 text-maroon-900">
          <ShieldAlert className="h-6 w-6 text-gold-700 shrink-0" aria-hidden="true" />
          <h1 className="font-display text-2xl font-semibold">
            Host Dashboard Setup Required
          </h1>
        </div>

        <p className="mt-3 text-sm text-ink-700 leading-relaxed">
          To enable invite-only Clerk host authentication and MongoDB persistence,
          configure the following server environment variables in{" "}
          <code className="rounded bg-cream-200 px-1.5 py-0.5 text-xs font-mono">
            .env.local
          </code>
          :
        </p>

        <ul className="mt-4 space-y-2 rounded-2xl border border-gold-500/35 bg-white p-4 text-xs font-mono text-maroon-950">
          <li>NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY</li>
          <li>CLERK_SECRET_KEY</li>
          <li>HOST_EMAIL (or HOST_USER_ID)</li>
          {missingMongo ? (
            <>
              <li>MONGODB_URI</li>
              <li>MONGODB_DB</li>
            </>
          ) : null}
        </ul>

        <p className="mt-4 text-xs text-ink-700 leading-relaxed">
          In your Clerk Dashboard, set the application to{" "}
          <strong>Restricted / Invite-only</strong> mode so public sign-up is
          disabled, and invite only the approved host email address.
        </p>

        <div className="mt-6">
          <Link
            href="/"
            className="inline-flex items-center rounded-full bg-maroon-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-maroon-800"
          >
            Return to Public Invitation
          </Link>
        </div>
      </div>
    </div>
  );
}
