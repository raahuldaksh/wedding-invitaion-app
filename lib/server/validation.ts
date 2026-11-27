import { z } from "zod";

export function normalizeIndianPhone(raw: string): string | null {
  const cleaned = raw.replace(/[\s\-().]/g, "");
  if (/^\+91[6-9]\d{9}$/.test(cleaned)) {
    return cleaned;
  }
  if (/^91[6-9]\d{9}$/.test(cleaned)) {
    return `+${cleaned}`;
  }
  if (/^0?[6-9]\d{9}$/.test(cleaned)) {
    const tenDigits = cleaned.startsWith("0") ? cleaned.slice(1) : cleaned;
    return `+91${tenDigits}`;
  }
  return null;
}

const RsvpSkipSchema = z.object({
  response: z.literal("skip"),
  browserToken: z.string().trim().min(16).max(128).optional(),
});

const RsvpSubmitSchema = z.object({
  response: z.enum(["attending", "not_attending"]),
  browserToken: z.string().trim().min(16).max(128).optional(),
  guestName: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(80, "Name must be 80 characters or fewer."),
  phone: z
    .string()
    .trim()
    .min(10, "Please enter a valid 10-digit mobile number.")
    .max(20, "Phone number is too long.")
    .transform((val, ctx) => {
      const normalized = normalizeIndianPhone(val);
      if (!normalized) {
        ctx.addIssue({
          code: "custom",
          message: "Please enter a valid Indian mobile number (10 digits).",
        });
        return z.NEVER;
      }
      return normalized;
    }),
  side: z.enum(["bride", "groom"], {
    error: "Please select bride or groom side.",
  }),
});

export const RsvpPayloadSchema = z.discriminatedUnion("response", [
  RsvpSkipSchema,
  RsvpSubmitSchema,
]);

export const GuestOpenSchema = z.object({
  guestName: z
    .string()
    .trim()
    .min(1, "Please enter your full name.")
    .max(60, "Name must be 60 characters or fewer."),
  browserToken: z
    .string()
    .trim()
    .min(16, "Invalid browser token.")
    .max(128, "Invalid browser token."),
});

export const GuestSessionSchema = z.object({
  browserToken: z
    .string()
    .trim()
    .min(16, "Invalid browser token.")
    .max(128, "Invalid browser token."),
});

export const SignInSchema = z.object({
  username: z.string().trim().min(1, "Username is required.").max(80),
  password: z.string().min(1, "Password is required.").max(128),
});

export const RegisterClientSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters.")
    .max(80),
  username: z
    .string()
    .trim()
    .toLowerCase()
    .min(3, "Username must be at least 3 characters.")
    .max(60)
    .regex(/^[a-z0-9._@-]+$/, "Username contains invalid characters."),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .max(128),
  inviteCode: z.string().trim().min(1, "Host invite code is required.").max(80),
});
