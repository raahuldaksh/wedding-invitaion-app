"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Languages } from "lucide-react";
import { WEDDING_CONTENT } from "@/content/wedding";
import { useInvitation } from "@/components/providers/InvitationProvider";
import { getGuestDisplayName } from "@/lib/client/transliterate-hi";
import {
  BaraatMotif,
  CelebratoryPetals,
  KalashMotif,
  ShehnaiMotif,
  ShriGaneshMotif,
} from "@/components/invitation/WeddingMotifs";

export function WelcomeReveal() {
  const {
    lang,
    toggleLang,
    guestName,
    guestNameHi,
    invitationId,
    openInvitationWithBackend,
    reloadAfterReveal,
    hasSeenReveal,
  } = useInvitation();

  const prefersReducedMotion = useReducedMotion();
  const [draftName, setDraftName] = useState<string | null>(null);
  const [stage, setStage] = useState<"prompt" | "opening" | "closing">("prompt");
  const [typedCount, setTypedCount] = useState(0);
  const [assignedId, setAssignedId] = useState<string>("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const inputName = draftName ?? guestName;
  const trimmedName = inputName.trim();
  const canOpen = trimmedName.length > 0 && !submitting;
  const displayId = assignedId || invitationId;

  const displayedCardName = getGuestDisplayName(
    trimmedName,
    lang,
    guestNameHi
  );

  // Real-time character-by-character handwriting reveal once card opens
  useEffect(() => {
    if (stage !== "opening") return;

    if (prefersReducedMotion) {
      const doneTimer = window.setTimeout(() => {
        setStage("closing");
      }, 4000);
      return () => window.clearTimeout(doneTimer);
    }

    const total = displayedCardName.length;
    const startDelay = 520;
    const perCharMs = Math.max(
      38,
      Math.min(72, Math.round(1150 / Math.max(1, total)))
    );

    let intervalId: number | null = null;
    let finishTimer: number | null = null;

    const delayTimer = window.setTimeout(() => {
      let current = 0;
      intervalId = window.setInterval(() => {
        current += 1;
        setTypedCount(current);
        if (current >= total) {
          if (intervalId !== null) window.clearInterval(intervalId);
          // Hold complete invitation card on screen for 4 seconds before continuing
          finishTimer = window.setTimeout(() => {
            setStage("closing");
          }, 4000);
        }
      }, perCharMs);
    }, startDelay);

    return () => {
      window.clearTimeout(delayTimer);
      if (intervalId !== null) window.clearInterval(intervalId);
      if (finishTimer !== null) window.clearTimeout(finishTimer);
    };
  }, [stage, displayedCardName, prefersReducedMotion]);

  // Reload after smooth exit fade
  useEffect(() => {
    if (stage !== "closing") return;
    const timer = window.setTimeout(
      () => {
        reloadAfterReveal();
      },
      prefersReducedMotion ? 150 : 480
    );
    return () => window.clearTimeout(timer);
  }, [stage, reloadAfterReveal, prefersReducedMotion]);

  if (hasSeenReveal) {
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canOpen) return;
    setError("");
    setSubmitting(true);

    try {
      const result = await openInvitationWithBackend(trimmedName);
      setAssignedId(result.guestId);
      setTypedCount(prefersReducedMotion ? displayedCardName.length : 0);
      setStage("opening");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : lang === "hi"
            ? "निमंत्रण खोलने में समस्या हुई। कृपया पुनः प्रयास करें।"
            : "Unable to open invitation right now."
      );
      setSubmitting(false);
    }
  };

  const writtenName = prefersReducedMotion
    ? displayedCardName
    : displayedCardName.slice(0, typedCount);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-dialog-title"
      initial={{ opacity: 1 }}
      animate={{ opacity: stage === "closing" ? 0 : 1 }}
      transition={{ duration: prefersReducedMotion ? 0.15 : 0.45, ease: "easeInOut" }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-maroon-950/48 px-4 py-6 backdrop-blur-md"
    >
      {/* Background / Unfolding Royal Hindu Wedding Invitation Card */}
      <div className="relative flex w-full max-w-[348px] sm:max-w-[436px] lg:max-w-[476px] items-center justify-center [perspective:1200px]">
        <motion.div
          initial={
            prefersReducedMotion
              ? { opacity: 0.94, scale: 0.96 }
              : { opacity: 0.9, scale: 0.91, rotate: -2, y: 8 }
          }
          animate={
            stage === "prompt"
              ? prefersReducedMotion
                ? { opacity: 0.94, scale: 0.96 }
                : { opacity: 0.92, scale: 0.93, rotate: -2, y: 8 }
              : { opacity: 1, scale: 1, rotate: 0, y: 0 }
          }
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full overflow-hidden rounded-2xl border border-gold-500/70 bg-gradient-to-b from-[#fffdf9] via-[#faf4e8] to-[#f3e7d1] p-6 sm:p-8 lg:p-10 text-center shadow-[0_28px_70px_-15px_rgba(24,4,7,0.68)]"
        >
          {/* Controlled celebratory petals on card open */}
          <CelebratoryPetals active={stage === "opening"} />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 sm:inset-3.5 rounded-xl border border-gold-500/40"
          />

          {/* Fine Shehnai illustrations along both sides */}
          <motion.div
            aria-hidden="true"
            animate={prefersReducedMotion ? undefined : { y: [0, -2, 0] }}
            transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-maroon-800/35"
          >
            <ShehnaiMotif className="h-7 w-7 sm:h-8 sm:w-8 -rotate-12" />
          </motion.div>

          <motion.div
            aria-hidden="true"
            animate={prefersReducedMotion ? undefined : { y: [0, 2, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-maroon-800/35"
          >
            <ShehnaiMotif className="h-7 w-7 sm:h-8 sm:w-8 rotate-12" />
          </motion.div>

          {/* Card Cover Flap */}
          {!prefersReducedMotion ? (
            <motion.div
              aria-hidden="true"
              initial={{ rotateY: 0, opacity: 1 }}
              animate={
                stage === "prompt"
                  ? { rotateY: 0, opacity: 1 }
                  : { rotateY: -108, opacity: 0 }
              }
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "left center", transformStyle: "preserve-3d" }}
              className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center rounded-2xl border border-gold-500/65 bg-gradient-to-br from-maroon-900 via-maroon-950 to-maroon-900 p-6 text-cream-50 shadow-xl"
            >
              <div className="absolute inset-3 rounded-xl border border-gold-400/35" />

              <ShriGaneshMotif className="h-9 w-9 text-gold-400" />
              <p className="mt-1.5 font-[family-name:var(--font-devanagari)] text-sm tracking-normal text-gold-400">
                श्री गणेशाय नमः
              </p>
              <p className="mt-1 font-[family-name:var(--font-devanagari)] text-2xl sm:text-3xl font-semibold tracking-normal text-white">
                {lang === "hi" ? "शुभ विवाह" : "Shubh Vivah"}
              </p>
              <div className="my-3 h-px w-14 bg-gold-500/60" />
              <p className="font-script text-3xl sm:text-4xl text-gold-400">
                {WEDDING_CONTENT.couple.line[lang]}
              </p>
              <p className="mt-2 font-display text-[11px] tracking-[0.2em] text-cream-200/90">
                10.12.2026
              </p>

              <BaraatMotif className="mt-4 h-6 w-40 text-gold-400/75" />
            </motion.div>
          ) : null}

          {/* Inside of the Unfolded Wedding Card */}
          <div className="relative z-0 py-2 sm:py-3">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, delay: 0.15 }}
              className="flex justify-center text-maroon-800"
            >
              <ShriGaneshMotif className="h-8 w-8 sm:h-9 sm:w-9" />
            </motion.div>

            <p className="mt-1 font-[family-name:var(--font-devanagari)] text-sm sm:text-base font-medium tracking-normal text-maroon-800">
              {lang === "hi" ? "श्री गणेशाय नमः" : "Shri Ganeshaya Namah"}
            </p>
            <p className="mt-0.5 font-[family-name:var(--font-devanagari)] text-2xl sm:text-[28px] font-semibold tracking-normal text-maroon-950">
              {lang === "hi" ? "शुभ विवाह" : "Shubh Vivah"}
            </p>

            <div className="mx-auto my-3 h-px w-16 bg-gold-500/60" />

            <p className="inline-block rounded-full border border-gold-500/35 bg-white/75 px-3.5 py-1 font-[family-name:var(--font-devanagari)] text-xs sm:text-sm font-medium tracking-normal text-maroon-900">
              {WEDDING_CONTENT.salutation[lang]}
            </p>

            {/* Real-time Handwritten / Devanagari Name Reveal */}
            <div className="mt-4 sm:mt-5 min-h-[3.25rem] sm:min-h-[3.75rem] flex flex-col items-center justify-center px-4">
              <p
                aria-live="polite"
                className={
                  lang === "hi"
                    ? "text-3xl sm:text-4xl font-semibold tracking-normal text-maroon-900 leading-snug break-words"
                    : "font-script text-4xl sm:text-5xl text-maroon-900 leading-snug break-words"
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
                {writtenName}
                {stage === "opening" &&
                  !prefersReducedMotion &&
                  typedCount < displayedCardName.length ? (
                  <span
                    aria-hidden="true"
                    className="ml-0.5 inline-block h-7 w-0.5 animate-pulse bg-gold-700 align-middle"
                  />
                ) : null}
              </p>
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                animate={{
                  scaleX:
                    stage === "opening" &&
                      (prefersReducedMotion || typedCount > 0)
                      ? 1
                      : 0,
                }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                style={{ transformOrigin: "left center" }}
                className="mt-1 h-px w-40 sm:w-52 bg-gradient-to-r from-transparent via-gold-500 to-transparent"
              />
            </div>

            {/* Ticket-style Guest ID Gold Stamp Reveal */}
            {displayId ? (
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.15 }}
                animate={{
                  opacity:
                    stage === "opening" &&
                      (prefersReducedMotion || typedCount >= displayedCardName.length)
                      ? 1
                      : 0,
                  scale: 1,
                }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="mt-2.5 inline-flex items-center gap-2 rounded-md border border-dashed border-gold-700/65 bg-maroon-900/5 px-3 py-1 text-[11px] font-semibold text-maroon-900"
              >
                <span className="text-gold-700 tracking-wide">
                  {lang === "hi" ? "अतिथि क्रमांक" : "GUEST ID"}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-maroon-950">{displayId}</span>
              </motion.div>
            ) : null}

            <p className="mt-3 font-display text-base sm:text-lg font-medium text-maroon-950">
              {WEDDING_CONTENT.couple.line[lang]}
            </p>
            <p className="mt-0.5 font-display text-[11px] sm:text-xs tracking-[0.2em] text-gold-700">
              10.12.2026
            </p>

            {/* Tasteful Doli & Baraat illustration near the bottom */}
            <div className="mt-3 flex justify-center text-maroon-800/65">
              <BaraatMotif className="h-6 w-44 sm:w-52" />
            </div>
          </div>
        </motion.div>

        {/* Compact Glassmorphism Welcome Panel */}
        <AnimatePresence>
          {stage === "prompt" ? (
            <motion.div
              key="glass-popup"
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 14, scale: 0.96 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -12, scale: 0.92 }
              }
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 z-20 mx-auto w-full max-w-[312px] sm:max-w-[360px] rounded-2xl border border-gold-400/55 bg-maroon-950/72 p-5 sm:p-6 text-center text-cream-50 shadow-[0_22px_55px_rgba(20,3,6,0.62)] backdrop-blur-xl"
            >
              {/* Language Toggle Pill */}
              <button
                type="button"
                onClick={toggleLang}
                aria-label={lang === "hi" ? "Switch to English" : "हिंदी में देखें"}
                className="absolute right-3.5 top-3.5 inline-flex items-center gap-1 rounded-full border border-gold-400/40 bg-maroon-900/80 px-2.5 py-1 text-[10px] font-semibold text-gold-400 hover:bg-maroon-800"
              >
                <Languages className="h-3 w-3" aria-hidden="true" />
                <span>{lang === "hi" ? "EN" : "हिंदी"}</span>
              </button>

              {/* Side Shehnai & Kalash accents */}
              <KalashMotif className="pointer-events-none absolute left-3.5 top-3.5 h-5 w-5 text-gold-400/45" />

              <div className="flex justify-center text-gold-400">
                <ShriGaneshMotif className="h-8 w-8" />
              </div>

              <p className="mt-1 font-[family-name:var(--font-devanagari)] text-sm font-medium tracking-normal text-gold-400">
                श्री गणेशाय नमः
              </p>

              <h2
                id="welcome-dialog-title"
                className="mt-0.5 font-[family-name:var(--font-devanagari)] text-2xl sm:text-[28px] font-semibold tracking-normal text-white"
              >
                शुभ विवाह
              </h2>

              <form onSubmit={handleSubmit} className="mt-4 space-y-3.5 text-left">
                <div>
                  <label
                    htmlFor="welcome-guest-name"
                    className="block text-center font-display text-xs sm:text-[13px] font-medium tracking-[0.1em] text-gold-400/95"
                  >
                    {lang === "hi" ? "अपना पूरा नाम लिखें" : "Enter your full name"}
                  </label>
                  <input
                    id="welcome-guest-name"
                    type="text"
                    required
                    maxLength={60}
                    autoFocus
                    disabled={submitting}
                    value={inputName}
                    onChange={(e) => setDraftName(e.target.value)}
                    placeholder={
                      lang === "hi" ? "अपना पूरा नाम लिखें" : "Enter your full name"
                    }
                    className="mt-2 w-full rounded-xl border border-gold-400/45 bg-white/95 px-3.5 py-2.5 text-center text-sm text-ink-900 placeholder:text-ink-700/45 focus:border-gold-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-400/35 disabled:opacity-70"
                  />
                </div>

                {error ? (
                  <p
                    role="alert"
                    className="rounded-lg bg-red-950/70 px-3 py-1.5 text-center text-xs text-red-100 border border-red-400/40"
                  >
                    {error}
                  </p>
                ) : null}

                <motion.button
                  type="submit"
                  disabled={!canOpen}
                  whileTap={
                    canOpen && !prefersReducedMotion ? { scale: 0.97 } : undefined
                  }
                  className="w-full rounded-xl bg-gradient-to-r from-gold-500 to-gold-400 px-5 py-2.5 text-sm font-semibold text-maroon-950 shadow-md transition-opacity hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-45 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  {submitting
                    ? lang === "hi"
                      ? "निमंत्रण तैयार हो रहा है..."
                      : "Preparing Invitation..."
                    : lang === "hi"
                      ? "निमंत्रण खोलें"
                      : "Open Invitation"}
                </motion.button>
              </form>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
