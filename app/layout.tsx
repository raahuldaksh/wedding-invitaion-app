import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import {
  Cinzel,
  Cormorant_Garamond,
  Great_Vibes,
  Noto_Serif_Devanagari,
  Plus_Jakarta_Sans,
  Rozha_One,
} from "next/font/google";
import "./globals.css";
import { InvitationProvider } from "@/components/providers/InvitationProvider";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const devanagari = Noto_Serif_Devanagari({
  variable: "--font-devanagari",
  subsets: ["devanagari"],
  weight: ["400", "600", "700"],
});

const rozha = Rozha_One({
  variable: "--font-rozha",
  subsets: ["devanagari", "latin"],
  weight: ["400"],
});

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: ["400"],
});

const appBaseUrl = process.env.APP_BASE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(appBaseUrl),
  title: {
    default: "Abhishek & Divya — Wedding Invitation | 10.12.2026",
    template: "%s | Abhishek & Divya Wedding",
  },
  description:
    "Join us in celebrating the wedding of Abhishek Kumar and Divya Bharti on 10 December 2026 at Sangeeta Banquet Hall, Patna.",
  openGraph: {
    title: "Abhishek & Divya — Wedding Invitation | 10.12.2026",
    description:
      "Join us in celebrating the wedding of Abhishek Kumar and Divya Bharti on 10 December 2026 in Patna.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const clerkKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY?.trim();

  const content = <InvitationProvider>{children}</InvitationProvider>;

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${cinzel.variable} ${jakarta.variable} ${devanagari.variable} ${rozha.variable} ${greatVibes.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream-50 text-ink-900 selection:bg-maroon-800 selection:text-white">
        {clerkKey ? (
          <ClerkProvider publishableKey={clerkKey}>{content}</ClerkProvider>
        ) : (
          content
        )}
      </body>
    </html>
  );
}
