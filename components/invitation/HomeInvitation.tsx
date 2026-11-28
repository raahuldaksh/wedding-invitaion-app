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
              className="mt-3 flex items-center justify-center flex-nowrap whitespace-nowrap text-[1.65rem] xs:text-[2.1rem] sm:text-5xl md:text-6xl lg:text-7xl font-normal leading-tight tracking-wide select-none"
            >
              <span
                className="text-[#f7e3a1] inline-block shrink-0"
                style={{
                  fontFamily: "var(--font-hiragenda)",
                  textShadow:
                    "0 0 16px rgba(247, 227, 161, 0.45), 0 0 32px rgba(212, 175, 55, 0.28), 0 2px 4px rgba(42, 6, 11, 0.8)",
                }}
              >
                Abhishek
              </span>{" "}
              <span className="font-sans text-[0.7rem] xs:text-[0.825rem] sm:text-xl md:text-2xl lg:text-[1.85rem] font-semibold text-white tracking-normal align-middle mx-1.5 sm:mx-2.5 shrink-0 inline-block">
                weds
              </span>{" "}
              <span
                className="text-[#f7e3a1] inline-block shrink-0"
                style={{
                  fontFamily: "var(--font-hiragenda)",
                  textShadow:
                    "0 0 16px rgba(247, 227, 161, 0.45), 0 0 32px rgba(212, 175, 55, 0.28), 0 2px 4px rgba(42, 6, 11, 0.8)",
                }}
              >
                Divya
              </span>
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
                          <span className="font-display text-xs font-semibold tracking-widest text-gold-700">
                            0{idx + 1}
                          </span>
                        </div>

                        <h3 className="mt-4 font-display text-xl sm:text-2xl font-semibold text-maroon-950 group-hover:text-maroon-800 transition-colors">
                          {ev.name[lang]}
                        </h3>

                        {ev.status !== "awaiting_confirmation" ? (
                          <div className="mt-2.5 flex items-center gap-2 text-xs sm:text-sm text-ink-900">
                            <Calendar
                              className="h-4 w-4 shrink-0 text-maroon-800"
                              aria-hidden="true"
                            />
                            <span>
                              {`${ev.printedDate}${
                                ev.weekday ? ` · ${ev.weekday[lang]}` : ""
                              }`}
                            </span>
                          </div>
                        ) : null}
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
                </div>

                <div className="mt-6">
                  <a
                    href={WEDDING_CONTENT.locations.groomResidence.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-maroon-900 px-5 py-2.5 text-xs font-semibold text-maroon-900 hover:bg-cream-100 transition-colors"
                  >
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{lang === "hi" ? "मानचित्र खोलें" : "Open in Maps"}</span>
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
        <p className="mx-auto max-w-xl font-display text-sm sm:text-base tracking-wide text-gold-400 leading-relaxed">
          {lang === "hi"
            ? "स्नेह और आशीर्वाद के साथ, हमारे इस शुभ दिन में आपका स्वागत है।"
            : "With love in our hearts, we welcome you to celebrate this special day with us."}
        </p>
        <div className="mt-3 flex flex-wrap items-center justify-center gap-5 text-[11px]">
          <Link href="/client/sign-in" className="hover:text-gold-400 underline underline-offset-4">
            {lang === "hi" ? "मेज़बान लॉगिन" : "Host Sign In"}
          </Link>
        </div>
        <div className="mt-4 flex flex-col items-center gap-2.5 border-t border-gold-500/15 pt-4 text-[11px] text-cream-200/75">
          <p>© 2026 Designed &amp; developed by Rahul Daaksh</p>
          <div className="flex items-center justify-center gap-4">
            <a
              href="https://www.linkedin.com/in/rahulinsilico/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn — Rahul Daaksh"
              className="inline-flex items-center justify-center rounded-full p-1.5 text-cream-200/80 transition-colors hover:bg-maroon-900/70 hover:text-gold-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
            >
              <svg
                className="h-4 w-4 shrink-0"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
              </svg>
              <span className="sr-only">LinkedIn — Rahul Daaksh</span>
            </a>
            <a
              href="https://github.com/raahuldaksh"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub — raahuldaksh"
              className="inline-flex items-center justify-center rounded-full p-1.5 text-cream-200/80 transition-colors hover:bg-maroon-900/70 hover:text-gold-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
            >
              <svg
                className="h-4 w-4 shrink-0"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5c.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34c-.46-1.16-1.11-1.47-1.11-1.47c-.91-.62.07-.6.07-.6c1 .07 1.53 1.03 1.53 1.03c.87 1.52 2.34 1.07 2.91.83c.09-.65.35-1.09.63-1.34c-2.22-.25-4.55-1.11-4.55-4.92c0-1.11.38-2 1.03-2.71c-.1-.25-.45-1.29.1-2.64c0 0 .84-.27 2.75 1.02c.79-.22 1.65-.33 2.5-.33c.85 0 1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02c.55 1.35.2 2.39.1 2.64c.65.71 1.03 1.6 1.03 2.71c0 3.82-2.34 4.66-4.57 4.91c.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
              </svg>
              <span className="sr-only">GitHub — raahuldaksh</span>
            </a>
            <a
              href="https://www.instagram.com/rahulinselico/?hl=en"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram — rahulinselico"
              className="inline-flex items-center justify-center rounded-full p-1.5 text-cream-200/80 transition-colors hover:bg-maroon-900/70 hover:text-gold-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
            >
              <svg
                className="h-4 w-4 shrink-0"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8A1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5a5 5 0 0 1-5 5a5 5 0 0 1-5-5a5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3a3 3 0 0 0 3 3a3 3 0 0 0 3-3a3 3 0 0 0-3-3Z" />
              </svg>
              <span className="sr-only">Instagram — rahulinselico</span>
            </a>
          </div>
          <div className="mt-1 flex flex-col items-center gap-2">
            <p className="font-display text-xs tracking-wide text-cream-100/90">
              {lang === "hi"
                ? "आइए, कुछ यादगार बनाएँ।"
                : "Let’s build something unforgettable."}
            </p>
            <a
              href="https://www.instagram.com/rahulinselico/?hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-gold-500/50 bg-maroon-900/80 px-4 py-1.5 text-[11px] font-semibold tracking-wide text-gold-400 transition-colors hover:bg-gold-500 hover:text-maroon-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
            >
              <span>{lang === "hi" ? "जुड़ें" : "Let’s Connect"}</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
