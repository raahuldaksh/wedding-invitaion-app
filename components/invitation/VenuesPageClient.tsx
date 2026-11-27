"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Car, ExternalLink, MapPin } from "lucide-react";
import { WEDDING_CONTENT } from "@/content/wedding";
import { useInvitation } from "@/components/providers/InvitationProvider";
import { TopBar } from "@/components/invitation/TopBar";
import { OrnamentDivider } from "@/components/invitation/Ornament";
import { RevealSection } from "@/components/motion/RevealSection";

export function VenuesPageClient() {
  const { lang } = useInvitation();

  return (
    <div className="flex min-h-screen flex-col bg-cream-50">
      <TopBar />

      <main className="flex-1 mx-auto w-full max-w-5xl px-4 py-12 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-maroon-800 hover:text-maroon-950"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{lang === "hi" ? "मुख्य पृष्ठ पर वापस" : "Back to Home"}</span>
        </Link>

        <div className="mt-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-700">
            {lang === "hi" ? "स्थान एवं यात्रा निर्देश" : "Venues & Travel Guide"}
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-maroon-950">
            {lang === "hi" ? "समारोह स्थल" : "Celebration Venues"}
          </h1>
          <OrnamentDivider className="mt-4" />
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <RevealSection>
            <article className="royal-card-border h-full rounded-3xl bg-white p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <span className="inline-block rounded-full bg-maroon-900 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-400">
                  {lang === "hi" ? "मुख्य विवाह स्थल" : "Wedding Venue"}
                </span>
                <h2 className="mt-4 font-display text-2xl sm:text-3xl font-semibold text-maroon-950">
                  {WEDDING_CONTENT.locations.venue.name[lang]}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-700">
                  {WEDDING_CONTENT.locations.venue.address[lang]}
                </p>
                <p className="mt-2 text-xs text-gold-700">
                  {WEDDING_CONTENT.locations.venue.note[lang]}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-gold-500/20">
                <a
                  href={WEDDING_CONTENT.locations.venue.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-maroon-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-maroon-800 transition-colors"
                >
                  <MapPin className="h-4 w-4 text-gold-400" aria-hidden="true" />
                  <span>{lang === "hi" ? "Google Maps में देखें" : "Open in Google Maps"}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          </RevealSection>

          <RevealSection delay={0.08}>
            <article className="royal-card-border h-full rounded-3xl bg-white p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <span className="inline-block rounded-full border border-gold-500/50 bg-cream-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-maroon-900">
                  {lang === "hi" ? "वर निवास" : "Groom's Residence"}
                </span>
                <h2 className="mt-4 font-display text-2xl sm:text-3xl font-semibold text-maroon-950">
                  {WEDDING_CONTENT.locations.groomResidence.name[lang]}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-700">
                  {WEDDING_CONTENT.locations.groomResidence.address[lang]}
                </p>
                <p className="mt-2 text-xs text-ink-700/80">
                  GPS: {WEDDING_CONTENT.locations.groomResidence.coordinates} ·{" "}
                  {WEDDING_CONTENT.locations.groomResidence.note[lang]}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-gold-500/20">
                <a
                  href={WEDDING_CONTENT.locations.groomResidence.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-maroon-900 px-5 py-2.5 text-xs font-semibold text-maroon-900 hover:bg-cream-100 transition-colors"
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>{lang === "hi" ? "निवास मानचित्र" : "Open Residence Map"}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          </RevealSection>
        </div>

        <RevealSection delay={0.12} className="mt-8">
          <div className="royal-card-border rounded-3xl bg-maroon-950 p-7 sm:p-9 text-cream-50 flex flex-col sm:flex-row items-center gap-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold-500/50 bg-maroon-900 text-gold-400">
              <Car className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display text-xl font-semibold text-gold-400">
                {lang === "hi" ? "बारात प्रस्थान विवरण" : "Barat Procession Details"}
              </h3>
              <p className="mt-1 text-sm text-cream-100/90 leading-relaxed">
                {WEDDING_CONTENT.processionNote[lang]}
              </p>
            </div>
          </div>
        </RevealSection>
      </main>
    </div>
  );
}
