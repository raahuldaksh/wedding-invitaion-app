"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Car, ExternalLink, Heart, MapPin } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { WEDDING_CONTENT } from "@/content/wedding";
import { useInvitation } from "@/components/providers/InvitationProvider";
import { TopBar } from "@/components/invitation/TopBar";
import { WelcomeReveal } from "@/components/invitation/WelcomeReveal";
import { TopWelcomeReveal } from "@/components/invitation/TopWelcomeReveal";
import { GoldenParticles } from "@/components/invitation/GoldenParticles";
import { Countdown } from "@/components/invitation/Countdown";
import { OrnamentDivider } from "@/components/invitation/Ornament";
import {
  BaraatMotif,
  HaldiKalashMotif,
  KalashMotif,
  MatkorMotif,
  ShehnaiMotif,
  ShriGaneshMotif,
} from "@/components/invitation/WeddingMotifs";
import { RevealSection } from "@/components/motion/RevealSection";
import { MainWeddingSection } from "@/components/invitation/MainWeddingSection";
import { RsvpSection } from "@/components/rsvp/RsvpSection";

export function HomeInvitation() {
  const { lang } = useInvitation();
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="flex min-h-screen flex-col bg-cream-50 text-ink-900">
      <TopBar />
      <WelcomeReveal />

      <main className="flex-1">
        <div className="bg-gradient-to-b from-maroon-950 via-maroon-900 to-maroon-950">
          {/* 1. PERSONAL INVITATION CARD (at the very top) */}
          <div id="invitation">
            <TopWelcomeReveal />
          </div>

          {/* 2. HERO */}
          <section
            id="home"
            className="relative overflow-hidden bg-transparent px-8 py-12 sm:px-14 sm:py-16 lg:px-20 lg:py-20 text-center text-cream-50"
          >
          <GoldenParticles />

          {/* Architectural corner frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 sm:inset-6 rounded-3xl border border-gold-500/30"
          />

          {/* Side ceremonial motifs */}
          <motion.div
            aria-hidden="true"
            animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none hidden sm:block absolute left-10 top-12 text-gold-400/35"
          >
            <KalashMotif className="h-9 w-9" />
          </motion.div>
          <motion.div
            aria-hidden="true"
            animate={prefersReducedMotion ? undefined : { y: [0, 4, 0] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none hidden sm:block absolute right-10 top-12 text-gold-400/35"
          >
            <ShehnaiMotif className="h-9 w-9" />
          </motion.div>

          <div className="relative z-10 mx-auto max-w-2xl px-2 sm:px-0">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55 }}
              className="flex flex-col items-center"
            >
              <ShriGaneshMotif className="h-10 w-10 sm:h-12 sm:w-12 text-gold-400" />
              <p className="mt-2 font-[family-name:var(--font-devanagari)] text-sm sm:text-base tracking-normal text-gold-400">
                श्री गणेशाय नमः
              </p>
            </motion.div>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-4 font-[family-name:var(--font-devanagari)] text-xl sm:text-2xl font-semibold tracking-normal text-cream-100"
            >
              {lang === "hi" ? "शुभ विवाह" : "Shubh Vivah"}
            </motion.p>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="mt-3 text-4xl sm:text-6xl lg:text-7xl font-normal text-white leading-tight tracking-wide"
            >
              <span style={{ fontFamily: "var(--font-hiragenda)" }}>Abhishek</span>
              {" "}
              <span className="font-script text-3xl sm:text-5xl font-normal text-gold-400 italic">
                weds
              </span>
              {" "}
              <span style={{ fontFamily: "var(--font-hiragenda)" }}>Divya</span>
            </motion.h1>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="mt-4"
            >
              <p className="font-display text-base sm:text-xl tracking-[0.2em] text-gold-400">
                {WEDDING_CONTENT.envelopeDate[lang]}
              </p>
              <p className="mt-2 text-xs sm:text-sm text-cream-200/90 max-w-xl mx-auto">
                {WEDDING_CONTENT.locations.venue.name[lang]} ·{" "}
                {WEDDING_CONTENT.locations.venue.address[lang]}
              </p>
            </motion.div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#celebrations"
                className="rounded-full bg-gold-500 px-6 py-2.5 text-xs sm:text-sm font-semibold text-maroon-950 hover:bg-gold-400 transition-colors"
              >
                {lang === "hi" ? "कार्यक्रम देखें" : "View Celebrations"}
              </a>
              <a
                href="#rsvp"
                className="rounded-full border border-gold-400/70 bg-white/10 px-6 py-2.5 text-xs sm:text-sm font-semibold text-white backdrop-blur-md hover:bg-white/20 transition-colors"
              >
                {lang === "hi" ? "हमें बताएँ" : "Let Us Know"}
              </a>
            </div>

            <div className="mt-7 flex justify-center text-gold-400/60">
              <BaraatMotif className="h-6 w-44 sm:w-56" />
            </div>
          </div>
        </section>

        {/* 3. COUNTDOWN */}
        <section
          id="countdown"
          aria-label={lang === "hi" ? "विवाह उलटी गिनती" : "Wedding Countdown"}
          className="bg-transparent px-4 py-10 sm:py-14 text-center text-cream-50"
        >
          <div className="mx-auto max-w-3xl">
            <p className="font-display text-xs sm:text-sm uppercase tracking-[0.26em] text-gold-400">
              {lang === "hi"
                ? "शुभ विवाह · 10 दिसम्बर 2026"
                : "Counting Down To 10 December 2026"}
            </p>
            <Countdown />
          </div>
        </section>
        </div>

        {/* 3.5 MAIN WEDDING CENTERPIECE */}
        <MainWeddingSection />

        {/* 4. CELEBRATIONS (Confirmed event schedule & details) */}
        <section
          id="celebrations"
          aria-labelledby="celebrations-heading"
          className="bg-cream-100/75 px-4 py-14 sm:px-6 sm:py-16"
        >
          <div className="mx-auto max-w-5xl">
            <RevealSection className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-700">
                {lang === "hi" ? "कार्यक्रम तालिका" : "Wedding Itinerary"}
              </p>
              <h2
                id="celebrations-heading"
                className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-maroon-950"
              >
                {lang === "hi" ? "मांगलिक कार्यक्रम" : "Celebrations"}
              </h2>
              <OrnamentDivider className="mt-4" />
            </RevealSection>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {WEDDING_CONTENT.events.map((ev, idx) => {
                const Motif =
                  ev.accentMotif === "matkor"
                    ? MatkorMotif
                    : ev.accentMotif === "haldi"
                      ? HaldiKalashMotif
                      : ev.accentMotif === "mandap"
                        ? ShriGaneshMotif
                        : KalashMotif;

                return (
                  <RevealSection key={ev.id} delay={idx * 0.05}>
                    <Link
                      href={`/events/${ev.slug}`}
                      className="group royal-card-border flex h-full flex-col justify-between rounded-2xl bg-white p-5 sm:p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-500"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-gold-500/40 bg-cream-100 text-maroon-900">
                            <Motif className="h-6 w-6" />
                          </div>
                          {ev.status === "awaiting_confirmation" ? (
                            <span className="shrink-0 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-900">
                              {lang === "hi" ? "तिथि शीघ्र" : "Date Pending"}
                            </span>
                          ) : (
                            <span className="font-display text-xs font-semibold tracking-widest text-gold-700">
                              0{idx + 1}
                            </span>
                          )}
                        </div>

                        <h3 className="mt-4 font-display text-xl sm:text-2xl font-semibold text-maroon-950 group-hover:text-maroon-800 transition-colors">
                          {ev.name[lang]}
                        </h3>

                        <div className="mt-2.5 flex items-center gap-2 text-xs sm:text-sm text-ink-900">
                          <Calendar
                            className="h-4 w-4 shrink-0 text-maroon-800"
                            aria-hidden="true"
                          />
                          <span>
                            {ev.status === "awaiting_confirmation"
                              ? `${ev.printedDate} · ${
                                  lang === "hi" ? "तिथि प्रतीक्षित" : "Pending"
                                }`
                              : `${ev.printedDate}${
                                  ev.weekday ? ` · ${ev.weekday[lang]}` : ""
                                }`}
                          </span>
                        </div>
                      </div>

                      <div className="mt-5 flex items-center gap-1.5 pt-3 border-t border-gold-500/20 text-xs font-semibold uppercase tracking-wider text-maroon-900 group-hover:text-maroon-700">
                        <span>
                          {lang === "hi" ? "विवरण देखें" : "View Details"}
                        </span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </div>
                    </Link>
                  </RevealSection>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. VENUE */}
        <section
          id="venue"
          aria-labelledby="venue-heading"
          className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-16"
        >
          <RevealSection className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-700">
              {lang === "hi" ? "यात्रा एवं स्थल" : "Venue & Directions"}
            </p>
            <h2
              id="venue-heading"
              className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-maroon-950"
            >
              {lang === "hi" ? "समारोह स्थल" : "Venue"}
            </h2>
            <OrnamentDivider className="mt-4" />
          </RevealSection>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <RevealSection>
              <article className="royal-card-border h-full rounded-3xl bg-white p-7 flex flex-col justify-between">
                <div>
                  <span className="inline-block rounded-full bg-maroon-900 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-400">
                    {lang === "hi" ? "मुख्य विवाह स्थल" : "Wedding Venue"}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-maroon-950">
                    {WEDDING_CONTENT.locations.venue.name[lang]}
                  </h3>
                  <p className="mt-2 text-sm text-ink-700 leading-relaxed">
                    {WEDDING_CONTENT.locations.venue.address[lang]}
                  </p>
                  <p className="mt-2 text-xs text-gold-700 font-mono">
                    {WEDDING_CONTENT.locations.venue.coordinates} ·{" "}
                    {WEDDING_CONTENT.locations.venue.dms}
                  </p>
                </div>

                <div className="mt-6">
                  <a
                    href={WEDDING_CONTENT.locations.venue.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-maroon-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-maroon-800 transition-colors"
                  >
                    <MapPin className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
                    <span>{lang === "hi" ? "मानचित्र खोलें" : "Open in Maps"}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </RevealSection>

            <RevealSection delay={0.08}>
              <article className="royal-card-border h-full rounded-3xl bg-white p-7 flex flex-col justify-between">
                <div>
                  <span className="inline-block rounded-full border border-gold-500/50 bg-cream-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-maroon-900">
                    {lang === "hi" ? "वर निवास" : "Groom's Residence"}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-maroon-950">
                    {WEDDING_CONTENT.locations.groomResidence.name[lang]}
                  </h3>
                  <p className="mt-2 text-sm text-ink-700 leading-relaxed">
                    {WEDDING_CONTENT.locations.groomResidence.address[lang]}
                  </p>
                  <p className="mt-2 text-xs text-ink-700/80">
                    GPS: {WEDDING_CONTENT.locations.groomResidence.coordinates}
                  </p>
                </div>

                <div className="mt-6">
                  <a
                    href={WEDDING_CONTENT.locations.groomResidence.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-maroon-900 px-5 py-2.5 text-xs font-semibold text-maroon-900 hover:bg-cream-100 transition-colors"
                  >
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{lang === "hi" ? "निवास मानचित्र" : "Residence Map"}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </RevealSection>
          </div>

          <RevealSection delay={0.12} className="mt-6">
            <div className="royal-card-border rounded-2xl bg-maroon-950 px-5 py-4 text-cream-50 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold-500/50 bg-maroon-900 text-gold-400">
                  <Car className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="text-sm text-cream-100/95">
                  {WEDDING_CONTENT.processionNote[lang]}
                </p>
              </div>
              <a
                href={WEDDING_CONTENT.locations.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-gold-500 px-4 py-2 text-xs font-semibold text-maroon-950 hover:bg-gold-400 transition-colors"
              >
                <span>{lang === "hi" ? "रास्ता देखें" : "Get Directions"}</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </RevealSection>
        </section>

        {/* 6. FAMILY */}
        <section
          id="family"
          aria-labelledby="family-heading"
          className="bg-cream-100/75 px-4 py-14 sm:px-6 sm:py-16"
        >
          <div className="mx-auto max-w-5xl">
            <RevealSection className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-700">
                {lang === "hi" ? "स्नेहिल आमंत्रण" : "With Warm Blessings"}
              </p>
              <h2
                id="family-heading"
                className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-maroon-950"
              >
                {lang === "hi" ? "परिवार एवं दर्शनाभिलाषी" : "Family"}
              </h2>
              <OrnamentDivider className="mt-4" />
            </RevealSection>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <RevealSection>
                <article className="royal-card-border rounded-3xl bg-white p-7 text-center">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
                    {WEDDING_CONTENT.couple.groom.relation[lang]}
                  </p>
                  <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-maroon-950">
                    {WEDDING_CONTENT.couple.groom.name[lang]}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-ink-900">
                    {WEDDING_CONTENT.couple.groom.parents[lang]}
                  </p>
                  <p className="mt-1.5 text-xs text-ink-700">
                    {WEDDING_CONTENT.couple.groom.address[lang]}
                  </p>
                </article>
              </RevealSection>

              <RevealSection delay={0.08}>
                <article className="royal-card-border rounded-3xl bg-white p-7 text-center">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
                    {WEDDING_CONTENT.couple.bride.relation[lang]}
                  </p>
                  <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-maroon-950">
                    {WEDDING_CONTENT.couple.bride.name[lang]}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-ink-900">
                    {WEDDING_CONTENT.couple.bride.parents[lang]}
                  </p>
                  <p className="mt-1.5 text-xs text-ink-700">
                    {WEDDING_CONTENT.couple.bride.address[lang]}
                  </p>
                </article>
              </RevealSection>
            </div>

            <RevealSection delay={0.12} className="mt-8">
              <div className="royal-card-border rounded-3xl bg-maroon-950 p-7 sm:p-9 text-center text-cream-50">
                <Heart className="mx-auto h-5 w-5 text-gold-400" aria-hidden="true" />
                <p className="mt-3 text-sm text-cream-100">
                  <strong className="text-white">
                    {lang === "hi" ? "प्रेषक: " : "Invited by: "}
                    {WEDDING_CONTENT.family.sender.name[lang]}
                  </strong>
                  {" · "}
                  {WEDDING_CONTENT.family.sender.address[lang]}
                </p>
                <p className="mt-3 text-xs sm:text-sm text-cream-200/90">
                  <span className="font-semibold text-gold-400">
                    {lang === "hi" ? "आकांक्षी: " : "Well-wishers: "}
                  </span>
                  {WEDDING_CONTENT.family.wellWishers
                    .map((w) => w[lang])
                    .join(", ")}
                </p>
                <p className="mt-2 text-xs sm:text-sm text-cream-200/90 max-w-2xl mx-auto leading-relaxed">
                  <span className="font-semibold text-gold-400">
                    {lang === "hi" ? "दर्शनाभिलाषी: " : "Darshanabhilashi: "}
                  </span>
                  {WEDDING_CONTENT.family.darshanabhilashi[lang]}
                </p>
              </div>
            </RevealSection>
          </div>
        </section>

        {/* 7. RSVP */}
        <div className="bg-cream-50 py-6">
          <RsvpSection />
        </div>
      </main>

      <footer className="border-t border-gold-500/25 bg-maroon-950 px-4 py-8 text-center text-xs text-cream-200/80">
        <p className="font-display text-sm tracking-widest text-gold-400">
          Abhishek weds Divya · 10.12.2026
        </p>
        <div className="mt-3 flex flex-wrap items-center justify-center gap-5 text-[11px]">
          <Link href="/client/sign-in" className="hover:text-gold-400 underline underline-offset-4">
            {lang === "hi" ? "मेज़बान लॉगिन" : "Host Sign In"}
          </Link>
        </div>
        <p className="mt-3 text-[10px] text-cream-200/55">
          Music by{" "}
          <a
            href="https://pixabay.com/users/leberch-42823964/?utm_source=link-attribution&utm_medium=referral&utm_campaign=music&utm_content=584474"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-gold-400"
          >
            Nikita Kondrashev
          </a>{" "}
          from{" "}
          <a
            href="https://pixabay.com//?utm_source=link-attribution&utm_medium=referral&utm_campaign=music&utm_content=584474"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-gold-400"
          >
            Pixabay
          </a>
        </p>
      </footer>
    </div>
  );
}
