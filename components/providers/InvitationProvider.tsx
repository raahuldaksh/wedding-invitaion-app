"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import type { Language } from "@/content/wedding";
import {
  AmbientWeddingPlayer,
  type MusicThemeId,
} from "@/lib/client/ambient-music";
import { formatGuestName } from "@/lib/client/transliterate-hi";

interface InvitationContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  guestName: string;
  setGuestName: (name: string) => void;
  guestNameHi: string;
  setGuestNameHi: (name: string) => void;
  invitationId: string;
  browserToken: string;
  openInvitationWithBackend: (name: string) => Promise<{
    guestId: string;
    guestName: string;
    guestAccessToken: string;
  }>;
  reloadAfterReveal: () => void;
  hasSeenReveal: boolean;
  completeReveal: () => void;
  reopenWelcome: () => void;
  isMusicPlaying: boolean;
  musicTheme: MusicThemeId;
  setMusicTheme: (theme: MusicThemeId) => void;
  musicNotice: string | null;
  toggleMusic: () => void;
}

const InvitationContext = createContext<InvitationContextValue | null>(null);

const STORAGE_LANG_KEY = "wedding_lang_v1";
const STORAGE_GUEST_KEY = "wedding_guest_name_v1";
const STORAGE_GUEST_HI_KEY = "wedding_guest_name_hi_v1";
const STORAGE_INVITE_ID_KEY = "wedding_invitation_id_v1";
const STORAGE_BROWSER_TOKEN_KEY = "wedding_browser_guest_token_v1";
const STORAGE_ACCESS_TOKEN_KEY = "wedding_guest_access_token_v1";
const STORAGE_REVEAL_KEY = "wedding_reveal_seen_v1";

function generateRandomBrowserToken(): string {
  const bytes = new Uint8Array(16);
  if (typeof window !== "undefined" && window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i += 1) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

export function InvitationProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>("en");
  const [guestName, setGuestNameState] = useState<string>("");
  const [guestNameHi, setGuestNameHiState] = useState<string>("");
  const [invitationId, setInvitationIdState] = useState<string>("");
  const [browserToken, setBrowserTokenState] = useState<string>("");
  const [hasSeenReveal, setHasSeenReveal] = useState<boolean>(true);
  const [isMusicPlaying, setIsMusicPlaying] = useState<boolean>(false);
  const [musicTheme, setMusicThemeState] = useState<MusicThemeId>("shehnai");
  const [musicNotice, setMusicNotice] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ambientRef = useRef<AmbientWeddingPlayer | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const savedLang = window.localStorage.getItem(STORAGE_LANG_KEY);
        if (savedLang === "en" || savedLang === "hi") {
          setLangState(savedLang);
        }
        const savedGuest = window.localStorage.getItem(STORAGE_GUEST_KEY);
        if (savedGuest) {
          setGuestNameState(savedGuest);
        }
        const savedGuestHi = window.localStorage.getItem(STORAGE_GUEST_HI_KEY);
        if (savedGuestHi) {
          setGuestNameHiState(savedGuestHi);
        }
        const savedInviteId = window.localStorage.getItem(STORAGE_INVITE_ID_KEY);
        if (savedInviteId) {
          setInvitationIdState(savedInviteId);
        }
        const savedToken = window.localStorage.getItem(STORAGE_BROWSER_TOKEN_KEY);
        if (savedToken) {
          setBrowserTokenState(savedToken);
          // Resume existing backend record if available without incrementing counter
          void fetch("/api/guest/session", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ browserToken: savedToken }),
          })
            .then((r) => (r.ok ? r.json() : null))
            .then((data) => {
              if (data?.found && data.guestId) {
                setInvitationIdState(data.guestId);
                window.localStorage.setItem(STORAGE_INVITE_ID_KEY, data.guestId);
                if (data.guestName) {
                  setGuestNameState(data.guestName);
                  window.localStorage.setItem(STORAGE_GUEST_KEY, data.guestName);
                }
              }
            })
            .catch(() => {
              // Keep localStorage values on offline/transient error
            });
        }
        const seen = window.sessionStorage.getItem(STORAGE_REVEAL_KEY);
        setHasSeenReveal(seen === "1");
      } catch {
        setHasSeenReveal(false);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (ambientRef.current) {
        ambientRef.current.dispose();
        ambientRef.current = null;
      }
    };
  }, []);

  const setLang = (next: Language) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_LANG_KEY, next);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  };

  const toggleLang = () => setLang(lang === "hi" ? "en" : "hi");

  const setGuestName = (name: string) => {
    const trimmed = formatGuestName(name).slice(0, 60);
    setGuestNameState(trimmed);
    try {
      if (trimmed) {
        window.localStorage.setItem(STORAGE_GUEST_KEY, trimmed);
      } else {
        window.localStorage.removeItem(STORAGE_GUEST_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  };

  const setGuestNameHi = (name: string) => {
    const trimmed = name.trim().slice(0, 80);
    setGuestNameHiState(trimmed);
    try {
      if (trimmed) {
        window.localStorage.setItem(STORAGE_GUEST_HI_KEY, trimmed);
      } else {
        window.localStorage.removeItem(STORAGE_GUEST_HI_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  };

  const openInvitationWithBackend = async (name: string) => {
    const trimmed = formatGuestName(name).slice(0, 60);
    let token = "";
    try {
      token = window.localStorage.getItem(STORAGE_BROWSER_TOKEN_KEY) || "";
      if (!token || token.length < 16) {
        token = generateRandomBrowserToken();
        window.localStorage.setItem(STORAGE_BROWSER_TOKEN_KEY, token);
      }
    } catch {
      token = browserToken || generateRandomBrowserToken();
    }
    setBrowserTokenState(token);

    const res = await fetch("/api/guest/open", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ guestName: trimmed, browserToken: token }),
    });

    const data = await res.json();
    if (!res.ok || !data?.guestId || !data?.guestAccessToken) {
      throw new Error(
        data?.error || "Unable to assign Invitation ID. Please try again."
      );
    }

    const resolvedGuestName = formatGuestName(data.guestName || trimmed);
    setGuestNameState(resolvedGuestName);
    setInvitationIdState(data.guestId);
    try {
      window.localStorage.setItem(STORAGE_GUEST_KEY, resolvedGuestName);
      window.localStorage.setItem(STORAGE_INVITE_ID_KEY, data.guestId);
      window.localStorage.setItem(
        STORAGE_ACCESS_TOKEN_KEY,
        data.guestAccessToken
      );
      window.sessionStorage.setItem(STORAGE_REVEAL_KEY, "1");
    } catch {
      // Ignore storage errors
    }

    return {
      guestId: data.guestId as string,
      guestName: (data.guestName || trimmed) as string,
      guestAccessToken: data.guestAccessToken as string,
    };
  };

  const reloadAfterReveal = () => {
    window.location.reload();
  };

  const completeReveal = () => {
    setHasSeenReveal(true);
    try {
      window.sessionStorage.setItem(STORAGE_REVEAL_KEY, "1");
    } catch {
      // Ignore storage errors
    }
  };

  const reopenWelcome = () => {
    setHasSeenReveal(false);
    try {
      window.sessionStorage.removeItem(STORAGE_REVEAL_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const setMusicTheme = (theme: MusicThemeId) => {
    setMusicThemeState(theme);
    if (ambientRef.current) {
      ambientRef.current.setTheme(theme);
    }
  };

  const toggleMusic = async () => {
    const musicUrl =
      process.env.NEXT_PUBLIC_MUSIC_URL?.trim() || "/audio/wedding-bg.mp3";

    if (isMusicPlaying) {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      if (ambientRef.current) {
        ambientRef.current.stop();
      }
      setIsMusicPlaying(false);
      setMusicNotice(null);
      return;
    }

    try {
      if (!audioRef.current) {
        const audio = new Audio(musicUrl);
        audio.loop = true;
        audio.volume = 0.34;
        audioRef.current = audio;
      }
      await audioRef.current.play();
      setIsMusicPlaying(true);
      setMusicNotice(null);
      return;
    } catch {
      // Fall back to built-in ambient soundscape if audio playback is blocked or unavailable
    }

    try {
      if (!ambientRef.current) {
        ambientRef.current = new AmbientWeddingPlayer();
      }
      ambientRef.current.start(musicTheme);
      setIsMusicPlaying(true);
      setMusicNotice(null);
    } catch {
      setIsMusicPlaying(false);
      setMusicNotice(
        lang === "hi"
          ? "ब्राउज़र ने ऑडियो चलाने की अनुमति नहीं दी।"
          : "Unable to play audio in this browser."
      );
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <InvitationContext.Provider
        value={{
          lang,
          setLang,
          toggleLang,
          guestName,
          setGuestName,
          guestNameHi,
          setGuestNameHi,
          invitationId,
          browserToken,
          openInvitationWithBackend,
          reloadAfterReveal,
          hasSeenReveal,
          completeReveal,
          reopenWelcome,
          isMusicPlaying,
          musicTheme,
          setMusicTheme,
          musicNotice,
          toggleMusic,
        }}
      >
        {children}
      </InvitationContext.Provider>
    </MotionConfig>
  );
}

export function useInvitation() {
  const ctx = useContext(InvitationContext);
  if (!ctx) {
    throw new Error("useInvitation must be used within InvitationProvider");
  }
  return ctx;
}
