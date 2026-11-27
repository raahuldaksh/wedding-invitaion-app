import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface MotifProps {
  className?: string;
}

/**
 * Graceful, respectful auspicious Shri Ganesh emblem.
 */
export function ShriGaneshMotif({ className = "h-9 w-9" }: MotifProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Halo Arch */}
      <path
        d="M14 44C10 34 12 20 22 13C26 10 30 9 32 9C34 9 38 10 42 13C52 20 54 34 50 44"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeOpacity="0.35"
        strokeLinecap="round"
      />
      {/* Mukut / Crown */}
      <path
        d="M24 19C26 13.5 29.5 11 32 9.5C34.5 11 38 13.5 40 19"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 21.5H42"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Tilak */}
      <path
        d="M32 14.5V19"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Ears */}
      <path
        d="M21 25C14.5 24 11.5 29 13.5 34.5C15 38.5 18.5 39.5 21.5 37.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M43 25C49.5 24 52.5 29 50.5 34.5C49 38.5 45.5 39.5 42.5 37.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Trunk */}
      <path
        d="M32 25.5C26 25.5 23.5 29.5 24.5 35.5C25.5 41.5 31 43.5 32 49C33 54 29 57 25 55.8C22.8 55.1 21.8 53 23.2 51"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="32" cy="11" r="1.2" fill="currentColor" />
    </svg>
  );
}

/**
 * Auspicious Mangal Kalash with coconut and mango leaves.
 */
export function KalashMotif({ className = "h-7 w-7" }: MotifProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M24 16C20 11 16 10 13 12C15 15 19 17 24 16Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M24 16C28 11 32 10 35 12C33 15 29 17 24 16Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="13" r="4.2" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M19 18H29L27.5 22H20.5L19 18Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M20.5 22C15.5 25 14 31 16.5 36.5C18.5 40 29.5 40 31.5 36.5C34 31 32.5 25 27.5 22"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M24 27.5V33.5M21 30.5H27"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Fine ceremonial Shehnai pair for side framing.
 */
export function ShehnaiMotif({ className = "h-8 w-8" }: MotifProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 10L29 33L33 35L27 38L26 34L10 12Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M36 10L19 33L15 35L21 38L22 34L38 12Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <circle cx="11" cy="10.5" r="1.2" fill="currentColor" />
      <circle cx="37" cy="10.5" r="1.2" fill="currentColor" />
    </svg>
  );
}

/**
 * Traditional wedding Dhol motif.
 */
export function DholMotif({ className = "h-7 w-7" }: MotifProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <ellipse cx="13" cy="24" rx="4" ry="10" stroke="currentColor" strokeWidth="1.5" />
      <ellipse cx="35" cy="24" rx="4" ry="10" stroke="currentColor" strokeWidth="1.5" />
      <path d="M13 14C20 12.5 28 12.5 35 14" stroke="currentColor" strokeWidth="1.5" />
      <path d="M13 34C20 35.5 28 35.5 35 34" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M16.5 16L21 33L25.5 15L30 33L33 17"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Tasteful Doli & Baraat procession illustration for the bottom of wedding cards.
 */
export function BaraatMotif({ className = "h-7 w-48" }: MotifProps) {
  return (
    <svg
      viewBox="0 0 220 34"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Ground hairline */}
      <path d="M8 29H212" stroke="currentColor" strokeWidth="1" strokeOpacity="0.55" />

      {/* Left Ceremonial Chhatri / Lantern */}
      <path
        d="M26 29V15M19 15C21.5 10.5 30.5 10.5 33 15H19Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle cx="26" cy="9" r="1.1" fill="currentColor" />

      {/* Center Doli / Palki */}
      <path
        d="M72 22H148"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M88 22V14C88 8 98 5 110 5C122 5 132 8 132 14V22"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M96 22C98 16.5 122 16.5 124 22"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <circle cx="110" cy="11.5" r="2" fill="currentColor" fillOpacity="0.75" />
      {/* Bearers silhouettes */}
      <circle cx="76" cy="18" r="1.8" fill="currentColor" />
      <path d="M76 20V29" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="144" cy="18" r="1.8" fill="currentColor" />
      <path d="M144 20V29" stroke="currentColor" strokeWidth="1.2" />

      {/* Right Ceremonial Chhatri / Lantern */}
      <path
        d="M194 29V15M187 15C189.5 10.5 198.5 10.5 201 15H187Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle cx="194" cy="9" r="1.1" fill="currentColor" />
    </svg>
  );
}

/**
 * Matkor earth-and-water ritual motif (ceremonial pot, earth mound, and water ripples).
 */
export function MatkorMotif({ className = "h-8 w-8" }: MotifProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Ceremonial pot */}
      <path
        d="M19 13H29L27.5 17H20.5L19 13Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M20.5 17C16 19.5 15 25.5 17.5 29.5C19.5 32.5 28.5 32.5 30.5 29.5C33 25.5 32 19.5 27.5 17"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Earth & water ripples */}
      <path
        d="M11 35C15 33.5 19 36.5 24 35C29 33.5 33 36.5 37 35"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M14 40C18 38.8 21 41 24 40C27 38.8 30 41 34 40"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeOpacity="0.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Mandapachhadan & Haldi Kalash motif (canopy arch, marigold garland, and kalash).
 */
export function HaldiKalashMotif({ className = "h-8 w-8" }: MotifProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Mandap canopy */}
      <path
        d="M10 16L24 8L38 16"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13 16V38M35 16V38"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      {/* Marigold garland */}
      <path
        d="M13 18C18 22.5 30 22.5 35 18"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeDasharray="2 2.5"
      />
      {/* Haldi Kalash */}
      <circle cx="24" cy="26" r="2.5" stroke="currentColor" strokeWidth="1.3" />
      <path
        d="M21 28.5C18.5 30.5 18.5 35 20.5 37.5C22 39 26 39 27.5 37.5C29.5 35 29.5 30.5 27 28.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

const PETAL_POSITIONS = [
  { left: "10%", delay: 0, dur: 2.8, drift: 14 },
  { left: "24%", delay: 0.25, dur: 3.1, drift: -12 },
  { left: "42%", delay: 0.12, dur: 2.9, drift: 10 },
  { left: "60%", delay: 0.35, dur: 3.2, drift: -15 },
  { left: "78%", delay: 0.18, dur: 2.7, drift: 12 },
  { left: "90%", delay: 0.4, dur: 3.0, drift: -10 },
];

/**
 * Brief, controlled celebratory petal drift along the top edge (never obscures text).
 */
export function CelebratoryPetals({ active = true }: { active?: boolean }) {
  const prefersReducedMotion = useReducedMotion();
  if (!active || prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-28 overflow-hidden"
    >
      {PETAL_POSITIONS.map((p, idx) => (
        <motion.svg
          key={idx}
          viewBox="0 0 16 16"
          style={{ left: p.left }}
          initial={{ y: -14, x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: [0, 76],
            x: [0, p.drift],
            opacity: [0, 0.75, 0],
            rotate: [0, 140],
          }}
          transition={{
            duration: p.dur,
            delay: p.delay,
            ease: "easeOut",
          }}
          className="absolute top-0 h-3.5 w-3.5 text-gold-500/75"
          fill="currentColor"
        >
          <path d="M8 1C11 4.5 13 8 8 15C3 8 5 4.5 8 1Z" />
        </motion.svg>
      ))}
    </div>
  );
}
