import React from "react";

export function EditorialHeroArtwork({
  coupleLine,
  dateLine,
}: {
  coupleLine: string;
  dateLine: string;
}) {
  return (
    <div className="relative flex h-full min-h-[380px] sm:min-h-[520px] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-maroon-950 via-maroon-900 to-maroon-800 p-8 text-center text-cream-50">
      {/* Subtle architectural frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-5 sm:inset-8 rounded-t-full border border-gold-500/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-7 sm:inset-10 rounded-t-full border border-gold-400/20"
      />

      {/* Minimalist mandala / lotus linework */}
      <svg
        aria-hidden="true"
        viewBox="0 0 240 240"
        className="pointer-events-none absolute h-72 w-72 sm:h-96 sm:w-96 text-gold-500/12"
        fill="none"
      >
        <circle cx="120" cy="120" r="108" stroke="currentColor" strokeWidth="0.8" />
        <circle cx="120" cy="120" r="82" stroke="currentColor" strokeWidth="0.8" strokeDasharray="4 4" />
        <path
          d="M120 18 L140 96 L222 120 L140 144 L120 222 L100 144 L18 120 L100 96 Z"
          stroke="currentColor"
          strokeWidth="0.8"
        />
      </svg>

      <div className="relative z-10 max-w-xs">
        <p className="font-display text-[11px] uppercase tracking-[0.34em] text-gold-400">
          Shubh Vivah
        </p>
        <div className="mx-auto my-4 h-px w-12 bg-gold-500/60" />
        <p className="font-script text-4xl sm:text-5xl text-white leading-tight">
          {coupleLine}
        </p>
        <p className="mt-4 font-display text-xs tracking-[0.26em] text-gold-400/90">
          {dateLine}
        </p>
      </div>
    </div>
  );
}
