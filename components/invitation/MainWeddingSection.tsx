"use client";

import React from "react";
import { Calendar, Car, Clock, ExternalLink, MapPin } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { WEDDING_CONTENT } from "@/content/wedding";
import { useInvitation } from "@/components/providers/InvitationProvider";
import { OrnamentDivider } from "@/components/invitation/Ornament";
import {
  BaraatMotif,
  KalashMotif,
  ShehnaiMotif,
  ShriGaneshMotif,
} from "@/components/invitation/WeddingMotifs";

export function MainWeddingSection() {
  const { lang } = useInvitation();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="main-wedding"
      aria-labelledby="main-wedding-heading"
      className="relative overflow-hidden bg-gradient-to-b from-white via-cream-100/70 to-white px-4 py-14 sm:px-6 sm:py-16 lg:py-20"
    >
      {/* Restrained flanking ceremonial motifs */}
      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none hidden sm:block absolute left-8 top-10 text-maroon-800/30"
      >
        <KalashMotif className="h-9 w-9" />
      </motion.div>
      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { y: [0, 4, 0] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none hidden sm:block absolute right-8 top-10 text-maroon-800/30"
      >
        <ShehnaiMotif className="h-9 w-9" />
      </motion.div>

      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <div className="flex justify-center text-maroon-800">
            <ShriGaneshMotif className="h-8 w-8" />
          </div>
          <p className="mt-1 text-xs font-semibold uppercase tracking-[0.26em] text-gold-700">
            {lang === "hi" ? "मुख्य विवाह समारोह" : "The Main Ceremony"}
          </p>
          <h2
            id="main-wedding-heading"
            className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-maroon-950"
          >
            {lang === "hi" ? "शुभ विवाह" : "Main Wedding"}
          </h2>
          <OrnamentDivider className="mt-4" />
        </div>

        {/* Mobile: 2-col portraits on top + details below; Desktop: Groom | Details | Bride */}
        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-12 lg:items-center">
          {/* Groom Portrait & Profile (Left on mobile & desktop) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="col-span-1 lg:col-span-4 flex flex-col items-center text-center"
          >
            <div className="relative w-full max-w-[240px] sm:max-w-[290px] rounded-t-full border border-gold-500/45 bg-gradient-to-b from-maroon-900/10 via-cream-100 to-white px-3 pt-5 pb-0 shadow-sm">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2 rounded-t-full border border-gold-500/25"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/groom-portrait.png"
                alt={
                  lang === "hi"
                    ? "वर — अभिषेक कुमार"
                    : "Groom — Abhishek Kumar"
                }
                className="relative z-10 mx-auto h-48 sm:h-64 lg:h-72 w-full object-contain drop-shadow-[0_14px_22px_rgba(42,6,11,0.18)]"
              />
            </div>

            <div className="mt-4 w-full max-w-[16rem] sm:max-w-[18rem] mx-auto px-2.5 sm:px-5 text-center">
              <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-700">
                {lang === "hi" ? "वर" : "Groom"}
              </p>
              <h3 className="mt-1 font-display text-lg sm:text-2xl font-semibold text-maroon-950 text-balance">
                {lang === "hi"
                  ? "अभिषेक कुमार"
                  : "Abhishek Kumar"}
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-ink-900 leading-relaxed text-balance">
                {lang === "hi"
                  ? "सत्येन्द्र प्रसाद एवं सुचिता देवी के द्वितीय सुपुत्र।"
                  : "Second son of Satyendra Prasad and Suchita Devi."}
              </p>
              <p className="mt-1.5 text-[11px] sm:text-xs text-ink-700 leading-relaxed text-balance">
                {lang === "hi"
                  ? "पारिवारिक पता: नवनीत नगर कॉलोनी, कमलदह पथ, मेहदीगंज, पटना-7"
                  : "Family address: Navneet Nagar Colony, Kamaldah Path, Mehdiganj, Patna-7."}
              </p>
            </div>
          </motion.div>

          {/* Bride Portrait & Profile (Right on mobile, Right on desktop via lg:order-3) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="col-span-1 lg:col-span-4 lg:order-3 flex flex-col items-center text-center"
          >
            <div className="relative w-full max-w-[240px] sm:max-w-[290px] rounded-t-full border border-gold-500/45 bg-gradient-to-b from-maroon-900/10 via-cream-100 to-white px-3 pt-5 pb-0 shadow-sm">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2 rounded-t-full border border-gold-500/25"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/bride-portrait.png"
                alt={
                  lang === "hi"
                    ? "वधू — दिव्या भारती"
                    : "Bride — Divya Bharti"
                }
                className="relative z-10 mx-auto h-48 sm:h-64 lg:h-72 w-full object-contain drop-shadow-[0_14px_22px_rgba(42,6,11,0.18)]"
              />
            </div>

            <div className="mt-4 w-full max-w-[16rem] sm:max-w-[18rem] mx-auto px-2.5 sm:px-5 text-center">
              <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-700">
                {lang === "hi" ? "वधू" : "Bride"}
              </p>
              <h3 className="mt-1 font-display text-lg sm:text-2xl font-semibold text-maroon-950 text-balance">
                {lang === "hi"
                  ? "दिव्या भारती"
                  : "Divya Bharti"}
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-ink-900 leading-relaxed text-balance">
                {lang === "hi"
                  ? "मुन्ना प्रसाद एवं पिंकी देवी की प्रथम सुपुत्री।"
                  : "First daughter of Munna Prasad and Pinki Devi."}
              </p>
              <p className="mt-1.5 text-[11px] sm:text-xs text-ink-700 leading-relaxed text-balance">
                {lang === "hi"
                  ? "ग्राम: मुजफ्फरा, इस्लामपुर, नालंदा, बिहार"
                  : "Village: Mujafara (मुजफ्फरा), Islampur, Nalanda, Bihar."}
              </p>
            </div>
          </motion.div>

          {/* Central Main Wedding Details Panel */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="col-span-2 lg:col-span-4 lg:order-2 mt-4 lg:mt-0"
          >
            <div className="royal-card-border relative rounded-3xl bg-maroon-950 p-6 sm:p-8 text-center text-cream-50 shadow-xl">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2.5 rounded-2xl border border-gold-500/35"
              />

              <p className="font-[family-name:var(--font-devanagari)] text-xs tracking-normal text-gold-400">
                {lang === "hi" ? "शुभ विवाह विवरण" : "Shubh Vivah"}
              </p>

              <div className="mt-3 flex items-center justify-center gap-2 text-base sm:text-lg font-display font-semibold text-white">
                <Calendar className="h-4 w-4 text-gold-400 shrink-0" aria-hidden="true" />
                <span>
                  {lang === "hi"
                    ? "10 दिसम्बर 2026, गुरुवार"
                    : "10 December 2026, Thursday"}
                </span>
              </div>

              <div className="mx-auto my-4 h-px w-16 bg-gold-500/50" />

              <div className="space-y-3 text-xs sm:text-sm text-cream-100/95">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-gold-400 font-semibold">
                    {lang === "hi" ? "विवाह स्थल" : "Venue"}
                  </p>
                  <p className="mt-0.5 font-display text-base font-semibold text-white">
                    {WEDDING_CONTENT.locations.venue.name[lang]}
                  </p>
                  <p className="mt-0.5 text-xs text-cream-200/85 leading-relaxed">
                    {WEDDING_CONTENT.locations.venue.address[lang]}
                  </p>
                </div>

                <div className="rounded-xl border border-gold-500/30 bg-maroon-900/60 p-3 space-y-2 text-left">
                  <div className="flex items-start gap-2">
                    <Car className="mt-0.5 h-4 w-4 text-gold-400 shrink-0" aria-hidden="true" />
                    <p className="text-xs leading-relaxed">
                      <strong className="text-gold-400">
                        {lang === "hi" ? "बारात प्रस्थान: " : "Barat departure: "}
                      </strong>
                      {lang === "hi"
                        ? "सायं 6:00 बजे वर निवास से निजी वाहन द्वारा"
                        : "6:00 PM from the groom's residence by private vehicle"}
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <Clock className="mt-0.5 h-4 w-4 text-gold-400 shrink-0" aria-hidden="true" />
                    <p className="text-xs leading-relaxed">
                      <strong className="text-gold-400">
                        {lang === "hi" ? "प्रतिभोज: " : "Pratibhoj: "}
                      </strong>
                      {lang === "hi"
                        ? "सायं 7:00 बजे से"
                        : "7:00 PM onwards"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                <a
                  href={WEDDING_CONTENT.locations.venue.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-gold-500 px-4 py-2 text-xs font-semibold text-maroon-950 hover:bg-gold-400 transition-colors"
                >
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{lang === "hi" ? "स्थल मानचित्र" : "Venue Maps"}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href={WEDDING_CONTENT.locations.groomResidence.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/60 px-4 py-2 text-xs font-semibold text-cream-50 hover:bg-maroon-800 transition-colors"
                >
                  <MapPin className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
                  <span>{lang === "hi" ? "वर निवास" : "Groom's Residence"}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href={WEDDING_CONTENT.locations.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/45 bg-maroon-900/70 px-4 py-2 text-xs font-semibold text-gold-400 hover:bg-maroon-800 transition-colors"
                >
                  <Car className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{lang === "hi" ? "रास्ता देखें" : "Directions"}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-4 flex justify-center text-gold-400/65">
                <BaraatMotif className="h-5 w-40" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
