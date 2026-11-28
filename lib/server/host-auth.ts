import { auth, currentUser } from "@clerk/nextjs/server";

if (typeof window !== "undefined") {
  throw new Error("lib/server/host-auth.ts is server-only.");
}

export function isClerkConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY?.trim() &&
      process.env.CLERK_SECRET_KEY?.trim()
  );
}

function getAllowedHostEmails(): Set<string> {
  const rawList = [
    process.env.HOST_EMAILS || "",
    process.env.HOST_EMAIL || "",
  ].join(",");

  const emails = rawList
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);

  return new Set(emails);
}

export function isHostIdentityConfigured(): boolean {
  return (
    getAllowedHostEmails().size > 0 ||
    Boolean(process.env.HOST_USER_ID?.trim())
  );
}

export type HostAuthResult =
  | { status: "unconfigured" }
  | { status: "unauthenticated" }
  | { status: "forbidden"; email: string }
  | { status: "authorized"; userId: string; email: string };

export async function requireApprovedHost(): Promise<HostAuthResult> {
  if (!isClerkConfigured() || !isHostIdentityConfigured()) {
    return { status: "unconfigured" };
  }

  const { userId } = await auth();
  if (!userId) {
    return { status: "unauthenticated" };
  }

  const user = await currentUser();
  if (!user) {
    return { status: "unauthenticated" };
  }

  const primaryEmail =
    user.emailAddresses.find((e) => e.id === user.primaryEmailAddressId)
      ?.emailAddress ||
    user.emailAddresses[0]?.emailAddress ||
    "";

  const expectedUserId = process.env.HOST_USER_ID?.trim();
  const allowedEmails = getAllowedHostEmails();

  const matchesUserId = Boolean(expectedUserId && userId === expectedUserId);
  const matchedVerifiedEmail = user.emailAddresses.find(
    (e) =>
      allowedEmails.has(e.emailAddress.trim().toLowerCase()) &&
      e.verification?.status === "verified"
  )?.emailAddress;

  if (!matchesUserId && !matchedVerifiedEmail) {
    return { status: "forbidden", email: primaryEmail };
  }

  return {
    status: "authorized",
    userId,
    email: primaryEmail || matchedVerifiedEmail || userId,
  };
}
