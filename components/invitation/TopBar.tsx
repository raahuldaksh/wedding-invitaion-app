"use client";

import React, { useEffect, useRef, useState } from "react";
import { Languages, MoreVertical, Music, VolumeX, X } from "lucide-react";
import { useInvitation } from "@/components/providers/InvitationProvider";
import { ShriGaneshMotif } from "@/components/invitation/WeddingMotifs";

export function TopBar() {
  const { lang, toggleLang, isMusicPlaying, toggleMusic, musicNotice } =
    useInvitation();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const navLinks = [
    { href: "#home", label: lang === "hi" ? "मुख्य पृष्ठ" : "Home" },
    { href: "#celebrations", label: lang === "hi" ? "कार्यक्रम" : "Celebrations" },
    { href: "#venue", label: lang === "hi" ? "स्थान" : "Venue" },
    { href: "#family", label: lang === "hi" ? "परिवार" : "Family" },
    { href: "#rsvp", label: "RSVP" },
  ];

  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="pointer-events-none absolute inset-x-0 top-0 z-40 bg-transparent text-cream-50">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          {/* Left: Graceful Shri Ganesh Emblem + Bilingual Wordmark */}
          <a
            href="#home"
            className="pointer-events-auto flex items-center gap-2 rounded-full bg-maroon-950/45 px-3 py-1 text-left backdrop-blur-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
          >
            <ShriGaneshMotif className="h-6 w-6 sm:h-7 sm:w-7 text-gold-400 shrink-0" />
            <span
              className={`text-sm sm:text-base font-semibold text-cream-50 ${
                lang === "hi"
                  ? "font-[family-name:var(--font-devanagari)] tracking-normal"
                  : "font-display tracking-wide"
              }`}
            >
              {lang === "hi" ? "शुभ विवाह" : "Wedding Celebration"}
            </span>
          </a>

          {/* Right: Clean Three-Dot Menu */}
          <div className="pointer-events-auto relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-haspopup="menu"
              aria-label={lang === "hi" ? "अनुभाग मेनू" : "Section navigation menu"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-maroon-950/45 text-gold-400 backdrop-blur-sm hover:bg-maroon-950/75 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
            >
              {menuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <MoreVertical className="h-5 w-5" aria-hidden="true" />
              )}
            </button>

            {menuOpen ? (
              <nav
                role="menu"
                aria-label={lang === "hi" ? "पृष्ठ अनुभाग" : "Page sections"}
                className="absolute right-0 mt-2 w-48 rounded-2xl border border-gold-500/35 bg-maroon-950/98 p-2 shadow-2xl backdrop-blur-xl"
              >
                {navLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    role="menuitem"
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-xl px-3.5 py-2 text-sm font-medium text-cream-100 hover:bg-maroon-800/80 hover:text-gold-400 transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
                <div className="my-1.5 h-px bg-gold-500/25" />
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    toggleLang();
                    setMenuOpen(false);
                  }}
                  className="flex w-full items-center justify-between rounded-xl px-3.5 py-2 text-sm font-medium text-gold-400 hover:bg-maroon-800/80 transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <Languages className="h-4 w-4" aria-hidden="true" />
                    <span>{lang === "hi" ? "English" : "हिंदी"}</span>
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-cream-200/70">
                    {lang === "hi" ? "EN" : "HI"}
                  </span>
                </button>
              </nav>
            ) : null}
          </div>
        </div>
      </header>

      {/* Bottom-Right Floating Sound Control */}
      <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2 sm:bottom-6 sm:right-6">
        {musicNotice ? (
          <div
            role="status"
            className="rounded-xl border border-gold-500/35 bg-maroon-950/95 px-3 py-1.5 text-xs text-cream-100 shadow-lg"
          >
            {musicNotice}
          </div>
        ) : null}

        <button
          type="button"
          onClick={toggleMusic}
          aria-pressed={isMusicPlaying}
          aria-label={
            isMusicPlaying
              ? lang === "hi"
                ? "संगीत बंद करें"
                : "Pause music"
              : lang === "hi"
                ? "संगीत चलाएं"
                : "Play music"
          }
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold-500/45 bg-maroon-950/92 text-cream-50 shadow-xl backdrop-blur-md hover:bg-maroon-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
        >
          {isMusicPlaying ? (
            <Music className="h-4 w-4 text-gold-400" aria-hidden="true" />
          ) : (
            <VolumeX className="h-4 w-4 text-cream-200/80" aria-hidden="true" />
          )}
          <span className="sr-only">
            {isMusicPlaying
              ? lang === "hi"
                ? "संगीत बंद करें"
                : "Mute sound"
              : lang === "hi"
                ? "संगीत चलाएं"
                : "Unmute sound"}
          </span>
        </button>
      </div>
    </>
  );
}
