"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  HeartHandshake,
  Languages,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { useInvitation } from "@/components/providers/InvitationProvider";
import { formatGuestName } from "@/lib/client/transliterate-hi";
import { OrnamentDivider } from "@/components/invitation/Ornament";
import { KalashMotif } from "@/components/invitation/WeddingMotifs";

type ResponseChoice = "attending" | "not_attending";
type FamilySide = "bride" | "groom";

function isValidIndianPhone(raw: string): boolean {
  const cleaned = raw.replace(/[\s\-().]/g, "");
  return (
    /^\+91[6-9]\d{9}$/.test(cleaned) ||
    /^91[6-9]\d{9}$/.test(cleaned) ||
    /^0?[6-9]\d{9}$/.test(cleaned)
  );
}

export function RsvpSection() {
  const { lang, toggleLang, guestName: savedGuestName, browserToken } =
    useInvitation();
  const prefersReducedMotion = useReducedMotion();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [draftGuestName, setDraftGuestName] = useState<string | null>(null);
  const [phone, setPhone] = useState("");
  const [choice, setChoice] = useState<ResponseChoice | null>(null);
  const [side, setSide] = useState<FamilySide | null>(null);

  const [touched, setTouched] = useState<{ name: boolean; phone: boolean }>({
    name: false,
    phone: false,
  });

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [savedChoice, setSavedChoice] = useState<ResponseChoice | null>(null);

  const popupMessage = useMemo(() => {
    if (!isPopupOpen || !savedChoice) return null;
    if (savedChoice === "attending") {
      return lang === "hi" ? "जश्न में मिलते हैं!" : "See you there!";
    }
    return lang === "hi"
      ? "आपकी शुभकामनाएँ अनमोल हैं।"
      : "Your wishes mean everything.";
  }, [isPopupOpen, savedChoice, lang]);

  const guestName = draftGuestName ?? savedGuestName;
  const trimmedName = guestName.trim();
  const trimmedPhone = phone.trim();

  const nameError = useMemo(() => {
    if (!touched.name) return "";
    if (!trimmedName) {
      return lang === "hi"
        ? "कृपया अपना नाम दर्ज करें।"
        : "Please enter your name.";
    }
    if (trimmedName.length < 2) {
      return lang === "hi"
        ? "नाम कम से कम 2 अक्षरों का होना चाहिए।"
        : "Name must be at least 2 characters.";
    }
    return "";
  }, [touched.name, trimmedName, lang]);

  const phoneError = useMemo(() => {
    if (!touched.phone) return "";
    if (!trimmedPhone) {
      return lang === "hi"
        ? "कृपया अपना मोबाइल नंबर दर्ज करें।"
        : "Please enter your phone number.";
    }
    if (!isValidIndianPhone(trimmedPhone)) {
      return lang === "hi"
        ? "कृपया 10 अंकों का सही मोबाइल नंबर दर्ज करें।"
        : "Please enter a valid 10-digit mobile number.";
    }
    return "";
  }, [touched.phone, trimmedPhone, lang]);

  const isNameValid = trimmedName.length >= 2 && trimmedName.length <= 80;
  const isPhoneValid = isValidIndianPhone(trimmedPhone);
  const isFormValid =
    isNameValid &&
    isPhoneValid &&
    choice !== null &&
    side !== null &&
    status !== "submitting";

  const choices: Array<{
    value: ResponseChoice;
    en: string;
    hi: string;
  }> = [
    {
      value: "attending",
      en: "Yes, I will join the celebration.",
      hi: "हाँ, मैं शामिल होऊँगा/होऊँगी",
    },
    {
      value: "not_attending",
      en: "Sorry, I am unable to join the celebration.",
      hi: "नहीं, मैं उपस्थित नहीं हो पाऊँगा/पाऊँगी",
    },
  ];

  const sides: Array<{
    value: FamilySide;
    en: string;
    hi: string;
  }> = [
    {
      value: "groom",
      en: "Groom’s Side",
      hi: "वर पक्ष",
    },
    {
      value: "bride",
      en: "Bride’s Side",
      hi: "वधू पक्ष",
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, phone: true });
    if (!isFormValid || !choice || !side) return;

    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          response: choice,
          browserToken: browserToken || undefined,
          guestName: formatGuestName(trimmedName),
          phone: trimmedPhone,
          side,
        }),
      });

      const data = await res.json().catch(() => null);
      if (!res.ok) {
        setStatus("error");
        setErrorMessage(
          data?.error ||
            (lang === "hi"
              ? "कृपया अपनी जानकारी जांचें और पुनः प्रयास करें।"
              : "Please check your details and try again.")
        );
        return;
      }

      setStatus("success");
      setSavedChoice(choice);
      setIsPopupOpen(true);
    } catch {
      setStatus("error");
      setErrorMessage(
        lang === "hi"
          ? "सर्वर से संपर्क नहीं हो सका। कृपया पुनः प्रयास करें।"
          : "Unable to save right now. Please try again."
      );
    }
  };

  return (
    <section
      id="rsvp"
      aria-labelledby="rsvp-heading"
      className="mx-auto max-w-xl px-4 py-12 sm:px-6"
    >
      <div className="royal-card-border relative overflow-hidden rounded-3xl border border-gold-500/45 bg-gradient-to-b from-[#faf4e8] via-[#f7eedc] to-[#f2e5ce] p-6 sm:p-8 shadow-xl">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 rounded-2xl border border-gold-500/25"
        />

        <div className="relative z-10">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 text-maroon-900">
              <KalashMotif className="h-6 w-6 text-gold-700" />
              <HeartHandshake className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2
              id="rsvp-heading"
              className={`mt-2 text-2xl sm:text-3xl font-semibold text-maroon-950 ${
                lang === "hi"
                  ? "font-[family-name:var(--font-devanagari)] tracking-normal"
                  : "font-display"
              }`}
            >
              {lang === "hi"
                ? "क्या आप हमारे साथ शामिल होंगे?"
                : "Will You Join Us?"}
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-ink-700">
              {lang === "hi"
                ? "कृपया समारोह में अपनी उपस्थिति के बारे में बताएं।"
                : "Please share your response so the family can plan your welcome."}
            </p>
            <OrnamentDivider className="mt-3" />
          </div>

          <AnimatePresence mode="wait">
            {!isFormOpen ? (
              <motion.div
                key="rsvp-trigger"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="mt-6 flex justify-center"
              >
                <motion.button
                  type="button"
                  onClick={() => setIsFormOpen(true)}
                  whileTap={
                    prefersReducedMotion ? undefined : { scale: 0.98 }
                  }
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-maroon-900 to-maroon-800 px-7 py-3.5 text-sm font-semibold text-cream-50 shadow-md transition-all hover:from-maroon-950 hover:to-maroon-900 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 cursor-pointer"
                >
                  <Sparkles
                    className="h-4 w-4 text-gold-400"
                    aria-hidden="true"
                  />
                  <span>
                    {lang === "hi" ? "अपना जवाब भेजें" : "Send Your Response"}
                  </span>
                </motion.button>
              </motion.div>
            ) : (
              <motion.form
                key="rsvp-form"
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, y: 10 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion
                    ? undefined
                    : { opacity: 0, y: -6 }
                }
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                onSubmit={handleSubmit}
                noValidate
                className="mt-5 space-y-5"
              >
                {/* Compact Global Language Toggle */}
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={toggleLang}
                    aria-label={
                      lang === "hi"
                        ? "Switch language to English"
                        : "भाषा हिंदी में बदलें"
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-gold-500/50 bg-white/85 px-3 py-1 text-xs font-medium text-maroon-900 shadow-xs transition-colors hover:border-maroon-800/50 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 cursor-pointer"
                  >
                    <Languages
                      className="h-3.5 w-3.5 text-gold-700"
                      aria-hidden="true"
                    />
                    <span>{lang === "hi" ? "English" : "हिंदी"}</span>
                  </button>
                </div>

                {/* 1. Guest Name */}
                <div>
                  <label
                    htmlFor="rsvp-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-maroon-900"
                  >
                    {lang === "hi" ? "अतिथि का नाम *" : "Guest Name *"}
                  </label>
                  <input
                    id="rsvp-name"
                    type="text"
                    required
                    maxLength={80}
                    value={guestName}
                    onChange={(e) => {
                      setDraftGuestName(e.target.value);
                      if (status === "error") setStatus("idle");
                    }}
                    onBlur={() =>
                      setTouched((prev) => ({ ...prev, name: true }))
                    }
                    aria-invalid={Boolean(nameError)}
                    aria-describedby={nameError ? "rsvp-name-error" : undefined}
                    placeholder={
                      lang === "hi"
                        ? "अपना पूरा नाम लिखें"
                        : "Enter your full name"
                    }
                    className="mt-1.5 w-full rounded-xl border border-gold-500/50 bg-white px-3.5 py-2.5 text-sm text-ink-900 placeholder:text-ink-700/45 focus:border-maroon-800 focus:outline-none focus:ring-2 focus:ring-maroon-800/15"
                  />
                  {nameError ? (
                    <p
                      id="rsvp-name-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-red-700"
                    >
                      {nameError}
                    </p>
                  ) : null}
                </div>

                {/* 2. Phone Number */}
                <div>
                  <label
                    htmlFor="rsvp-phone"
                    className="block text-xs font-semibold uppercase tracking-wider text-maroon-900"
                  >
                    {lang === "hi" ? "मोबाइल नंबर *" : "Phone Number *"}
                  </label>
                  <input
                    id="rsvp-phone"
                    type="tel"
                    required
                    inputMode="tel"
                    maxLength={20}
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (status === "error") setStatus("idle");
                    }}
                    onBlur={() =>
                      setTouched((prev) => ({ ...prev, phone: true }))
                    }
                    aria-invalid={Boolean(phoneError)}
                    aria-describedby={
                      phoneError ? "rsvp-phone-error" : undefined
                    }
                    placeholder="+91 98XXXXXXXX"
                    className="mt-1.5 w-full rounded-xl border border-gold-500/50 bg-white px-3.5 py-2.5 text-sm text-ink-900 placeholder:text-ink-700/45 focus:border-maroon-800 focus:outline-none focus:ring-2 focus:ring-maroon-800/15"
                  />
                  {phoneError ? (
                    <p
                      id="rsvp-phone-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-red-700"
                    >
                      {phoneError}
                    </p>
                  ) : null}
                </div>

                {/* 3. Required Single-Choice Attendance Radio Group */}
                <fieldset>
                  <legend className="block text-xs font-semibold uppercase tracking-wider text-maroon-900">
                    {lang === "hi" ? "आपकी उपस्थिति *" : "Your Response *"}
                  </legend>
                  <div
                    role="radiogroup"
                    aria-label={
                      lang === "hi" ? "आपकी उपस्थिति" : "Your Response"
                    }
                    className="mt-2 grid grid-cols-1 gap-2.5"
                  >
                    {choices.map((opt) => {
                      const active = choice === opt.value;
                      const isPositive = opt.value === "attending";
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => {
                            setChoice(opt.value);
                            if (status === "error") setStatus("idle");
                          }}
                          className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-xs sm:text-sm font-medium transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 ${
                            active
                              ? isPositive
                                ? "border-maroon-900 bg-gradient-to-r from-maroon-900 to-maroon-800 text-cream-50 ring-2 ring-gold-500/60 shadow-md"
                                : "border-maroon-900 bg-maroon-900 text-cream-50 shadow-md"
                              : isPositive
                                ? "border-gold-500/65 bg-gradient-to-r from-[#fffdf7] to-[#fdf6e4] text-maroon-950 hover:border-gold-600 hover:bg-white shadow-xs"
                                : "border-gold-500/45 bg-white/85 text-maroon-950 hover:bg-white"
                          }`}
                        >
                          <span
                            className={
                              lang === "hi"
                                ? "font-[family-name:var(--font-devanagari)] tracking-normal"
                                : ""
                            }
                          >
                            {opt[lang]}
                          </span>
                          <span
                            aria-hidden="true"
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                              active
                                ? "border-gold-400 bg-gold-500 text-maroon-950"
                                : "border-gold-500/50 bg-transparent"
                            }`}
                          >
                            {active ? (
                              <Check className="h-3 w-3 stroke-[3]" />
                            ) : null}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* 4. Required Single-Choice Side Selection */}
                <fieldset>
                  <legend className="block text-xs font-semibold uppercase tracking-wider text-maroon-900">
                    {lang === "hi"
                      ? "आप किस पक्ष से हैं? *"
                      : "Which Side Are You From? *"}
                  </legend>
                  <div
                    role="radiogroup"
                    aria-label={
                      lang === "hi" ? "वर या वधू पक्ष" : "Family Side"
                    }
                    className="mt-2 grid grid-cols-2 gap-2.5"
                  >
                    {sides.map((s) => {
                      const active = side === s.value;
                      return (
                        <button
                          key={s.value}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => {
                            setSide(s.value);
                            if (status === "error") setStatus("idle");
                          }}
                          className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-center text-xs sm:text-sm font-medium transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 ${
                            active
                              ? "border-maroon-900 bg-maroon-900 text-cream-50 shadow-md"
                              : "border-gold-500/45 bg-white text-maroon-950 hover:bg-cream-100"
                          }`}
                        >
                          <span
                            className={
                              lang === "hi"
                                ? "font-[family-name:var(--font-devanagari)] tracking-normal"
                                : ""
                            }
                          >
                            {s[lang]}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {status === "error" && errorMessage ? (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs sm:text-sm text-red-900"
                  >
                    {errorMessage}
                  </div>
                ) : null}

                {/* 5. Submit Button */}
                <motion.button
                  type="submit"
                  disabled={!isFormValid}
                  whileTap={
                    isFormValid && !prefersReducedMotion
                      ? { scale: 0.985 }
                      : undefined
                  }
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-maroon-900 to-maroon-800 px-5 py-3.5 text-sm font-semibold text-cream-50 shadow-md transition-all hover:from-maroon-950 hover:to-maroon-900 disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 cursor-pointer"
                >
                  <Send className="h-4 w-4 text-gold-400" aria-hidden="true" />
                  <span>
                    {status === "submitting"
                      ? lang === "hi"
                        ? "भेजा जा रहा है..."
                        : "Sending..."
                      : lang === "hi"
                        ? "अपना जवाब भेजें"
                        : "Send Response"}
                  </span>
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Compact 3–4 Word Confirmation Popup */}
      <AnimatePresence>
        {popupMessage ? (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
            onClick={() => setIsPopupOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="rsvp-confirm-popup-text"
              initial={
                prefersReducedMotion ? false : { opacity: 0, scale: 0.92, y: 8 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReducedMotion ? undefined : { opacity: 0, scale: 0.94 }
              }
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xs rounded-2xl border border-gold-500/60 bg-maroon-950 px-6 py-7 text-center text-cream-50 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setIsPopupOpen(false)}
                aria-label={lang === "hi" ? "बंद करें" : "Close"}
                className="absolute right-3 top-3 rounded-full p-1 text-cream-200/70 hover:bg-maroon-900 hover:text-gold-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <CheckCircle2
                className={`mx-auto h-9 w-9 ${
                  savedChoice === "attending"
                    ? "text-gold-400"
                    : "text-cream-200"
                }`}
                aria-hidden="true"
              />
              <p
                id="rsvp-confirm-popup-text"
                className={`mt-3 text-lg font-semibold text-gold-400 ${
                  lang === "hi"
                    ? "font-[family-name:var(--font-devanagari)] tracking-normal"
                    : "font-display tracking-wide"
                }`}
              >
                {popupMessage}
              </p>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
