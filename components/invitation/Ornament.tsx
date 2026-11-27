import React from "react";

export function OrnamentDivider({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center gap-3 text-gold-500 ${className}`}
      aria-hidden="true"
    >
      <span className="h-px w-14 sm:w-24 bg-gradient-to-r from-transparent to-gold-500/75" />
      <svg
        width="26"
        height="26"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <path
          d="M14 2L17.2 10.8L26 14L17.2 17.2L14 26L10.8 17.2L2 14L10.8 10.8L14 2Z"
          stroke="currentColor"
          strokeWidth="1.2"
          fill="currentColor"
          fillOpacity="0.14"
        />
        <circle cx="14" cy="14" r="2.2" fill="currentColor" />
      </svg>
      <span className="h-px w-14 sm:w-24 bg-gradient-to-l from-transparent to-gold-500/75" />
    </div>
  );
}

export function CoupleCrest({ className = "" }: { className?: string }) {
  return (
    <div
      className={`inline-flex items-center justify-center ${className}`}
      aria-hidden="true"
    >
      <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-gold-500/60 bg-maroon-950/60 shadow-inner">
        <div className="absolute inset-1.5 rounded-full border border-gold-400/35" />
        <span className="font-display text-lg font-semibold tracking-widest text-gold-400">
          A<span className="mx-1 text-cream-50/80 text-xs">&amp;</span>D
        </span>
      </div>
    </div>
  );
}
