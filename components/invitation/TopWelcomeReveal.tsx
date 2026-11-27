"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Edit3 } from "lucide-react";
import { WEDDING_CONTENT } from "@/content/wedding";
import { useInvitation } from "@/components/providers/InvitationProvider";
import { getGuestDisplayName } from "@/lib/client/transliterate-hi";
import {
  BaraatMotif,
  CelebratoryPetals,
  ShehnaiMotif,
  ShriGaneshMotif,
} from "@/components/invitation/WeddingMotifs";

export function TopWelcomeReveal() {
  const {
    lang,
    guestName,
    guestNameHi,
    setGuestNameHi,
    invitationId,
    reopenWelcome,
  } = useInvitation();
  const prefersReducedMotion = useReducedMotion();
  const [editingHi, setEditingHi] = useState(false);
  const [hiDraft, setHiDraft] = useState("");

  if (!guestName && !invitationId) {
    return null;
  }

  const displayedName = getGuestDisplayName(guestName, lang, guestNameHi);

  const startEditHi = () => {
    setHiDraft(guestNameHi || getGuestDisplayName(guestName, "hi"));
    setEditingHi(true);
  };

  const saveEditHi = (e: React.FormEvent) => {
    e.preventDefault();
    setGuestNameHi(hiDraft);
    setEditingHi(false);
  };

  return (
    <section
      aria-label={lang === "hi" ? "अतिथि स्वागत" : "Guest Welcome"}
      className="relative overflow-hidden bg-transparent px-4 pt-14 pb-5 sm:px-6 sm:pt-16 sm:pb-6 text-cream-50"
    >
      <CelebratoryPetals active={Boolean(guestName)} />

      {/* Fine Shehnai illustrations on both sides */}
      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { y: [0, -2, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 sm:left-8 text-gold-400/35"
      >
        <ShehnaiMotif className="h-5 w-5 sm:h-6 sm:w-6 -rotate-12" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { y: [0, 2, 0] }}
        transition={{ duration: 5.0, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 sm:right-8 text-gold-400/35"
      >
        <ShehnaiMotif className="h-5 w-5 sm:h-6 sm:w-6 rotate-12" />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-xl text-center">
        {/* Step 1: Auspicious Shri Ganesh Emblem & Salutation */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center"
        >
          <ShriGaneshMotif className="h-6 w-6 sm:h-7 sm:w-7 text-gold-400" />
          <p
            className={`mt-1.5 inline-block rounded-full border border-gold-500/40 bg-maroon-900/70 px-3 py-0.5 text-[10px] sm:text-xs font-medium text-gold-400 ${lang === "hi"
              ? "font-[family-name:var(--font-devanagari)] tracking-normal"
              : "font-display tracking-[0.12em] uppercase"
              }`}
          >
            {WEDDING_CONTENT.salutation[lang]}
          </p>
        </motion.div>

        {/* Step 2: Guest Name Reveal (English Script or Hindi Devanagari) */}
        {guestName ? (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3.5 sm:mt-4 flex flex-col items-center px-6"
          >
            {lang === "hi" && editingHi ? (
              <form
                onSubmit={saveEditHi}
                className="flex items-center gap-2 max-w-xs w-full justify-center"
              >
                <input
                  type="text"
                  value={hiDraft}
                  onChange={(e) => setHiDraft(e.target.value)}
                  maxLength={80}
                  aria-label="हिंदी नाम सुधारें"
                  className="w-full rounded-lg border border-gold-500/60 bg-white px-2.5 py-1 text-center font-[family-name:var(--font-devanagari)] text-sm text-maroon-950 focus:outline-none focus:ring-2 focus:ring-gold-500"
                />
                <button
                  type="submit"
                  aria-label="सहेजें"
                  className="rounded-lg bg-gold-500 p-1.5 text-maroon-950 hover:bg-gold-400"
                >
                  <Check className="h-3.5 w-3.5" />
                </button>
              </form>
            ) : (
              <div className="inline-flex items-center gap-1.5">
                <p
                  className={
                    lang === "hi"
                      ? "text-2xl sm:text-3xl font-semibold tracking-normal text-white leading-snug break-words"
                      : "font-script text-3xl sm:text-4xl text-white leading-tight break-words"
                  }
                  style={
                    lang === "hi"
                      ? {
                          fontFamily:
                            "var(--font-hindi-guest), var(--font-rozha), var(--font-devanagari), serif",
                        }
                      : undefined
                  }
                >
                  {displayedName}
                </p>
                <button
                  type="button"
                  onClick={lang === "hi" ? startEditHi : reopenWelcome}
                  title={
                    lang === "hi"
                      ? "हिंदी नाम सुधारें"
                      : "Edit guest name"
                  }
                  aria-label={
                    lang === "hi" ? "हिंदी नाम सुधारें" : "Edit guest name"
                  }
                  className="rounded-full p-1 text-gold-400/80 hover:bg-maroon-800 hover:text-gold-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            <motion.div
              aria-hidden="true"
              initial={prefersReducedMotion ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.65, delay: 0.28, ease: "easeOut" }}
              style={{ transformOrigin: "center" }}
              className="mt-1 h-px w-32 sm:w-44 bg-gradient-to-r from-transparent via-gold-400 to-transparent"
            />
          </motion.div>
        ) : null}

        {/* Step 3: Ticket-style Guest ID Stamp */}
        {invitationId ? (
          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, scale: 1.15, y: 4 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 0.42,
              delay: 0.42,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-1.5 inline-flex items-center overflow-hidden rounded border border-gold-500/50 bg-maroon-950/90 shadow-sm"
          >
            <span
              className={`bg-gold-500 px-1.5 py-[1px] text-[8px] font-semibold text-maroon-950 ${lang === "hi"
                ? "font-[family-name:var(--font-devanagari)] tracking-normal"
                : "uppercase tracking-[0.1em]"
                }`}
            >
              {lang === "hi" ? "अतिथि क्रमांक" : "Guest ID"}
            </span>
            <span
              aria-hidden="true"
              className="h-3.5 border-l border-dashed border-gold-500/45"
            />
            <span className="px-1.5 py-[1px] font-mono text-[9px] sm:text-[10px] font-semibold tracking-wide text-gold-400">
              {invitationId}
            </span>
          </motion.div>
        ) : null}

        {/* Tasteful Doli & Baraat illustration at bottom */}
        <motion.div
          aria-hidden="true"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.54 }}
          className="mt-2.5 flex justify-center text-gold-400/50"
        >
          <BaraatMotif className="h-6 w-44 sm:w-52" />
        </motion.div>
      </div>
    </section>
  );
}
