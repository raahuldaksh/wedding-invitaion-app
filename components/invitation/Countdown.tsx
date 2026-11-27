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
      <div className="mt-6 h-28 flex items-center justify-center text-sm text-cream-200/80">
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
    { value: timeLeft.days, label: lang === "hi" ? "दिन" : "Days" },
    { value: timeLeft.hours, label: lang === "hi" ? "घंटे" : "Hours" },
    { value: timeLeft.minutes, label: lang === "hi" ? "मिनट" : "Minutes" },
    { value: timeLeft.seconds, label: lang === "hi" ? "सेकंड" : "Seconds" },
  ];

  return (
    <div
      aria-label={lang === "hi" ? "विवाह उलटी गिनती" : "Wedding countdown"}
      className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5 max-w-2xl mx-auto"
    >
      {units.map((u, idx) => (
        <motion.div
          key={u.label}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: idx * 0.07 }}
          className="rounded-2xl border border-gold-500/50 bg-gradient-to-b from-maroon-900/95 to-maroon-950 px-3 py-5 sm:py-6 text-center shadow-lg"
        >
          <div className="font-display text-4xl sm:text-5xl font-bold text-gold-400 tabular-nums leading-none">
            {String(u.value).padStart(2, "0")}
          </div>
          <div className="mt-2 text-xs sm:text-sm font-medium uppercase tracking-[0.18em] text-cream-100/90">
            {u.label}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
