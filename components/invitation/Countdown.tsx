"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { WEDDING_MAIN_DATE_ISO } from "@/content/wedding";
import { useInvitation } from "@/components/providers/InvitationProvider";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function computeTimeLeft(): TimeLeft {
  const target = new Date(WEDDING_MAIN_DATE_ISO).getTime();
  const now = Date.now();
  if (Number.isNaN(target) || now >= target) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  const diff = target - now;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, isPast: false };
}

export function Countdown() {
  const { lang } = useInvitation();
  const prefersReducedMotion = useReducedMotion();
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const initialTimer = window.setTimeout(() => {
      setTimeLeft(computeTimeLeft());
    }, 0);
    const id = window.setInterval(() => {
      setTimeLeft(computeTimeLeft());
    }, 1000);
    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(id);
    };
  }, []);

  if (!timeLeft) {
    return (
      <div className="mt-6 h-20 flex items-center justify-center text-sm text-cream-200/80">
        {lang === "hi" ? "शुभ विवाह गणना..." : "Loading countdown..."}
      </div>
    );
  }

  if (timeLeft.isPast) {
    return (
      <div className="mt-6 inline-block rounded-full border border-gold-500/50 bg-maroon-900/85 px-6 py-2.5 text-sm sm:text-base text-gold-400">
        {lang === "hi"
          ? "शुभ विवाह समारोह — आपके आशीर्वाद के लिए धन्यवाद"
          : "Celebrations are here — thank you for your blessings"}
      </div>
    );
  }

  const units = [
    { value: timeLeft.days,    label: lang === "hi" ? "दिन"    : "Days"    },
    { value: timeLeft.hours,   label: lang === "hi" ? "घंटे"   : "Hours"   },
    { value: timeLeft.minutes, label: lang === "hi" ? "मिनट"   : "Minutes" },
    { value: timeLeft.seconds, label: lang === "hi" ? "सेकंड"  : "Seconds" },
  ];

  return (
    <div aria-label={lang === "hi" ? "विवाह उलटी गिनती" : "Wedding countdown"}>
      {/* Warm sentence */}
      <motion.p
        initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mt-4 mb-6 text-xs sm:text-sm text-cream-200/80 italic max-w-sm sm:max-w-md mx-auto leading-relaxed px-2"
      >
        {lang === "hi"
          ? "हर पल हमें उस शुभ दिन के और करीब ला रहा है—आइए, इस खुशी को साथ मनाएँ।"
          : "Every moment brings us closer to our special day—let's celebrate this joy together."}
      </motion.p>

      {/* Single shared card — all 4 units in one row */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mx-auto max-w-xs sm:max-w-sm md:max-w-md rounded-2xl border border-gold-500/40 bg-gradient-to-b from-maroon-900/95 to-maroon-950 px-4 py-5 sm:px-6 sm:py-6"
        style={{
          boxShadow:
            "0 0 32px 6px rgba(212,175,55,0.18), 0 0 8px 2px rgba(212,175,55,0.10), 0 8px 32px -8px rgba(42,6,11,0.5)",
        }}
      >
        <div className="flex items-center justify-center gap-0">
          {units.map((u, idx) => (
            <React.Fragment key={u.label}>
              {/* Unit block */}
              <div className="flex-1 text-center min-w-0 px-1 sm:px-2">
                <div className="font-display text-2xl sm:text-4xl md:text-5xl font-bold text-gold-400 tabular-nums leading-none">
                  {String(u.value).padStart(2, "0")}
                </div>
                <div className="mt-1.5 text-[9px] sm:text-xs font-medium uppercase tracking-[0.16em] text-cream-100/80">
                  {u.label}
                </div>
              </div>
              {/* Separator dot between units, not after last */}
              {idx < units.length - 1 && (
                <span
                  aria-hidden="true"
                  className="self-start mt-1 text-gold-500/60 text-lg sm:text-2xl font-light select-none leading-none"
                >
                  :
                </span>
              )}
            </React.Fragment>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
