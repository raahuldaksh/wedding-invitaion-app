"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { WEDDING_CONTENT } from "@/content/wedding";
import { useInvitation } from "@/components/providers/InvitationProvider";
import { getGuestDisplayName } from "@/lib/client/transliterate-hi";
import {
  BaraatMotif,
  CelebratoryPetals,
  ShehnaiMotif,
  ShriGaneshMotif,
} from "@/components/invitation/WeddingMotifs";

function splitGraphemes(text: string): string[] {
  if (!text) return [];
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" });
    return Array.from(segmenter.segment(text), (s) => s.segment);
  }
  return Array.from(text);
}

interface TypewriterGuestNameProps {
  initialIsHi: boolean;
  englishName: string;
  hindiName: string;
  prefersReducedMotion: boolean | null;
  onEdit: () => void;
  lang: "en" | "hi";
}

function TypewriterGuestName({
  initialIsHi,
  englishName,
  hindiName,
  prefersReducedMotion,
  onEdit,
  lang,
}: TypewriterGuestNameProps) {
  const [currentIsHi, setCurrentIsHi] = useState<boolean>(initialIsHi);
  const [mode, setMode] = useState<"pausing" | "deleting" | "typing">("pausing");

  // Track the underlying raw Unicode text for current mode
  const activeUnicodeText = currentIsHi ? hindiName : englishName;
  const activeGraphemes = useMemo(
    () => splitGraphemes(activeUnicodeText),
    [activeUnicodeText]
  );

  const [graphemeCount, setGraphemeCount] = useState<number>(() =>
    splitGraphemes(initialIsHi ? hindiName : englishName).length
  );

  // Typewriter / backspace loop
  useEffect(() => {
    if (prefersReducedMotion || !activeUnicodeText) return;

    if (mode === "pausing") {
      // 10 steady cursor blinks at 0.75s per blink = 7500ms
      const timer = setTimeout(() => {
        setMode("deleting");
      }, 7500);
      return () => clearTimeout(timer);
    }

    if (mode === "deleting") {
      if (graphemeCount > 0) {
        // Balanced backspacing rhythm (115ms per grapheme)
        const timer = setTimeout(() => {
          setGraphemeCount((prev) => Math.max(0, prev - 1));
        }, 115);
        return () => clearTimeout(timer);
      } else {
        // Fully erased: pause briefly, toggle language script, and begin typing
        const timer = setTimeout(() => {
          setCurrentIsHi((prev) => !prev);
          setMode("typing");
        }, 400);
        return () => clearTimeout(timer);
      }
    }

    if (mode === "typing") {
      if (graphemeCount < activeGraphemes.length) {
        // Balanced, readable typing pace (155ms per grapheme)
        const timer = setTimeout(() => {
          setGraphemeCount((prev) => Math.min(activeGraphemes.length, prev + 1));
        }, 155);
        return () => clearTimeout(timer);
      } else {
        // Fully typed: settle briefly then start 10-blink cycle
        const timer = setTimeout(() => {
          setMode("pausing");
        }, 350);
        return () => clearTimeout(timer);
      }
    }
  }, [mode, graphemeCount, activeGraphemes.length, prefersReducedMotion, activeUnicodeText]);

  // Unicode grapheme slice
  const currentUnicodeSlice = prefersReducedMotion
    ? activeUnicodeText
    : activeGraphemes.slice(0, graphemeCount).join("");

  // For Devanagari rendering: use Unicode text with grapheme-aware typing
  // to ensure all matras, conjuncts, and accents attach seamlessly without breaking
  const displayedText = currentUnicodeSlice;

  return (
    <button
      type="button"
      onClick={onEdit}
      title={lang === "hi" ? "नाम बदलने के लिए टैप करें" : "Tap name to edit"}
      aria-label={lang === "hi" ? "नाम बदलने के लिए टैप करें" : "Tap name to edit"}
      className="group inline-flex max-w-full items-center justify-center text-center cursor-pointer transition-opacity hover:opacity-90 active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400/50 rounded-lg p-0.5"
    >
      <p
        className={
          currentIsHi
            ? "max-w-full font-normal text-white leading-relaxed tracking-normal text-[20px] sm:text-[24px] md:text-[38px] lg:text-[44px]"
            : "max-w-full font-normal text-white leading-snug tracking-wide break-words text-[24px] sm:text-[28px] md:text-[46px] lg:text-[54px]"
        }
        style={{
          fontFamily: currentIsHi
            ? "'Ams Minar', 'Ams Tushar', var(--font-rozha), var(--font-devanagari), serif"
            : "'Revx Neue', var(--font-jakarta), sans-serif",
        }}
      >
        {displayedText}
      </p>
      {!prefersReducedMotion && (
        <span
          aria-hidden="true"
          className="ml-1.5 inline-block h-[0.85em] w-[2px] sm:w-[2.5px] align-middle bg-white animate-cursor-blink rounded-full shadow-[0_0_4px_rgba(255,255,255,0.85)]"
        />
      )}
    </button>
  );
}

export function TopWelcomeReveal() {
  const {
    lang,
    guestName,
    guestNameHi,
    invitationId,
    reopenWelcome,
  } = useInvitation();
  const prefersReducedMotion = useReducedMotion();

  // Prepare English and Hindi versions
  const englishName = useMemo(() => {
    return guestName ? getGuestDisplayName(guestName, "en") : "";
  }, [guestName]);

  const hindiName = useMemo(() => {
    return guestName ? getGuestDisplayName(guestName, "hi", guestNameHi) : "";
  }, [guestName, guestNameHi]);

  if (!guestName && !invitationId) {
    return null;
  }

  return (
    <section
      aria-label={lang === "hi" ? "अतिथि स्वागत" : "Guest Welcome"}
      className="relative overflow-hidden bg-transparent px-4 pt-14 pb-5 sm:px-6 sm:pt-16 sm:pb-6 md:pt-20 md:pb-8 lg:pt-24 lg:pb-10 text-cream-50"
    >
      <CelebratoryPetals active={Boolean(guestName)} />

      {/* Fine Shehnai illustrations on both sides */}
      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { y: [0, -2, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 sm:left-8 md:left-16 lg:left-24 text-gold-400/35"
      >
        <ShehnaiMotif className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8 lg:h-10 lg:w-10 -rotate-12" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { y: [0, 2, 0] }}
        transition={{ duration: 5.0, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 sm:right-8 md:right-16 lg:right-24 text-gold-400/35"
      >
        <ShehnaiMotif className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8 lg:h-10 lg:w-10 rotate-12" />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-xl md:max-w-3xl text-center">
        {/* Step 1: Auspicious Shri Ganesh Emblem & Salutation */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center"
        >
          <ShriGaneshMotif className="h-6 w-6 sm:h-7 sm:w-7 md:h-10 md:w-10 lg:h-12 lg:w-12 text-gold-400" />
          <p
            className={`mt-1.5 md:mt-2.5 inline-block rounded-full border border-gold-500/40 bg-maroon-900/70 px-3 py-0.5 md:px-5 md:py-1 text-[10px] sm:text-xs md:text-sm lg:text-base font-medium text-gold-400 ${lang === "hi"
              ? "font-[family-name:var(--font-devanagari)] tracking-normal"
              : "font-display tracking-[0.12em] uppercase"
              }`}
          >
            {WEDDING_CONTENT.salutation[lang]}
          </p>
        </motion.div>

        {/* Step 2: Guest Name Reveal with Typewriter Alternation & Blinking Cursor */}
        {guestName ? (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3.5 sm:mt-4 md:mt-6 lg:mt-7 flex flex-col items-center px-4"
          >
            <TypewriterGuestName
              key={`${lang}-${guestName}`}
              initialIsHi={lang === "hi"}
              englishName={englishName}
              hindiName={hindiName}
              prefersReducedMotion={prefersReducedMotion}
              onEdit={reopenWelcome}
              lang={lang}
            />

            <motion.div
              aria-hidden="true"
              initial={prefersReducedMotion ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.65, delay: 0.28, ease: "easeOut" }}
              style={{ transformOrigin: "center" }}
              className="mt-1 md:mt-2.5 h-px w-32 sm:w-44 md:w-64 lg:w-80 bg-gradient-to-r from-transparent via-gold-400 to-transparent"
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
            className="mt-1.5 md:mt-3.5 inline-flex items-center overflow-hidden rounded md:rounded-md border border-gold-500/50 bg-maroon-950/90 shadow-sm"
          >
            <span
              className={`bg-gold-500 px-1.5 py-[1px] md:px-3 md:py-1 text-[8px] md:text-xs font-semibold text-maroon-950 ${lang === "hi"
                ? "font-[family-name:var(--font-devanagari)] tracking-normal"
                : "uppercase tracking-[0.1em]"
                }`}
            >
              {lang === "hi" ? "अतिथि क्रमांक" : "Guest ID"}
            </span>
            <span
              aria-hidden="true"
              className="h-3.5 md:h-5 border-l border-dashed border-gold-500/45"
            />
            <span className="px-1.5 py-[1px] md:px-3 md:py-1 font-mono text-[9px] sm:text-[10px] md:text-xs lg:text-sm font-semibold tracking-wide text-gold-400">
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
          className="mt-2.5 md:mt-4 flex justify-center text-gold-400/50"
        >
          <BaraatMotif className="h-6 w-44 sm:w-52 md:h-9 md:w-72 lg:h-10 lg:w-80" />
        </motion.div>
      </div>
    </section>
  );
}
