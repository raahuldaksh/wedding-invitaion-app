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
      className="mx-auto max-w-md sm:max-w-lg px-4 pt-1 pb-5 sm:px-6 sm:pt-2 sm:pb-6"
    >
      <div className="relative bg-transparent px-2 py-3 sm:px-4 sm:py-4">
        <div className="relative z-10">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 text-gold-400">
              <KalashMotif className="h-4 w-4 sm:h-5 sm:w-5 text-gold-400" />
              <HeartHandshake className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
            </div>
            <h2
              id="rsvp-heading"
              className={`mt-1.5 text-xl sm:text-2xl font-semibold text-gold-400 ${
                lang === "hi"
                  ? "font-[family-name:var(--font-devanagari)] tracking-normal"
                  : "font-display tracking-wide"
              }`}
            >
              {lang === "hi"
                ? "क्या आप हमारे साथ शामिल होंगे?"
                : "Will You Join Us?"}
            </h2>
            <p className="mt-1 text-xs sm:text-[13px] text-cream-200/85">
              {lang === "hi"
                ? "कृपया समारोह में अपनी उपस्थिति के बारे में बताएं।"
                : "Please share your response so the family can plan your welcome."}
            </p>
            <OrnamentDivider className="mt-2.5 opacity-75" />
          </div>

          <AnimatePresence mode="wait">
            {!isFormOpen ? (
              <motion.div
                key="rsvp-trigger"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="mt-4 flex justify-center"
              >
                <motion.button
                  type="button"
                  onClick={() => setIsFormOpen(true)}
                  whileTap={
                    prefersReducedMotion ? undefined : { scale: 0.98 }
                  }
                  className="inline-flex w-auto items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-gold-500 to-gold-400 px-4 py-2 text-xs sm:text-sm font-semibold text-maroon-950 shadow-md transition-all hover:from-gold-400 hover:to-gold-300 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 cursor-pointer"
                >
                  <Sparkles
                    className="h-3.5 w-3.5 text-maroon-950"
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
                    : { opacity: 0, y: 8 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion
                    ? undefined
                    : { opacity: 0, y: -4 }
                }
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                onSubmit={handleSubmit}
                noValidate
                className="mt-4 space-y-3.5 border-t border-gold-500/20 pt-3.5"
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
                    className="inline-flex items-center gap-1.5 rounded-full border border-gold-500/40 bg-maroon-900/70 px-2.5 py-1 text-[11px] font-medium text-gold-400 transition-colors hover:border-gold-400 hover:bg-maroon-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 cursor-pointer"
                  >
                    <Languages
                      className="h-3 w-3 text-gold-400"
                      aria-hidden="true"
                    />
                    <span>{lang === "hi" ? "English" : "हिंदी"}</span>
                  </button>
                </div>

                {/* 1. Guest Name */}
                <div>
                  <label
                    htmlFor="rsvp-name"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-gold-400/90"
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
                    className="mt-1 w-full rounded-xl border border-gold-500/35 bg-maroon-900/55 px-3 py-2 text-xs sm:text-sm text-cream-50 placeholder:text-cream-200/40 focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/20"
                  />
                  {nameError ? (
                    <p
                      id="rsvp-name-error"
                      role="alert"
                      className="mt-1 text-[11px] font-medium text-amber-300"
                    >
                      {nameError}
                    </p>
                  ) : null}
                </div>

                {/* 2. Phone Number */}
                <div>
                  <label
                    htmlFor="rsvp-phone"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-gold-400/90"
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
                    className="mt-1 w-full rounded-xl border border-gold-500/35 bg-maroon-900/55 px-3 py-2 text-xs sm:text-sm text-cream-50 placeholder:text-cream-200/40 focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/20"
                  />
                  {phoneError ? (
                    <p
                      id="rsvp-phone-error"
                      role="alert"
                      className="mt-1 text-[11px] font-medium text-amber-300"
                    >
                      {phoneError}
                    </p>
                  ) : null}
                </div>

                {/* 3. Required Single-Choice Attendance Radio Group */}
                <fieldset>
                  <legend className="block text-[11px] font-semibold uppercase tracking-wider text-gold-400/90">
                    {lang === "hi" ? "आपकी उपस्थिति *" : "Your Response *"}
                  </legend>
                  <div
                    role="radiogroup"
                    aria-label={
                      lang === "hi" ? "आपकी उपस्थिति" : "Your Response"
                    }
                    className="mt-1.5 grid grid-cols-1 gap-2"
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
                          className={`flex items-center justify-between gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm font-medium transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 ${
                            active
                              ? isPositive
                                ? "border-gold-400 bg-gradient-to-r from-gold-500/25 to-gold-400/15 text-white ring-1 ring-gold-400 shadow-sm"
                                : "border-gold-400/80 bg-maroon-800/80 text-white ring-1 ring-gold-400/60 shadow-sm"
                              : isPositive
                                ? "border-gold-500/50 bg-maroon-900/65 text-cream-50 hover:border-gold-400 hover:bg-maroon-900/85"
                                : "border-gold-500/30 bg-maroon-900/40 text-cream-200 hover:border-gold-500/55 hover:bg-maroon-900/70"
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
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                              active
                                ? "border-gold-400 bg-gold-500 text-maroon-950"
                                : "border-gold-500/50 bg-transparent"
                            }`}
                          >
                            {active ? (
                              <Check className="h-2.5 w-2.5 stroke-[3]" />
                            ) : null}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* 4. Required Single-Choice Side Selection */}
                <fieldset>
                  <legend className="block text-[11px] font-semibold uppercase tracking-wider text-gold-400/90">
                    {lang === "hi"
                      ? "आप किस पक्ष से हैं? *"
                      : "Which Side Are You From? *"}
                  </legend>
                  <div
                    role="radiogroup"
                    aria-label={
                      lang === "hi" ? "वर या वधू पक्ष" : "Family Side"
                    }
                    className="mt-1.5 grid grid-cols-2 gap-2"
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
                          className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2 text-center text-xs sm:text-sm font-medium transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 ${
                            active
                              ? "border-gold-400 bg-gold-500/25 text-white ring-1 ring-gold-400 shadow-sm"
                              : "border-gold-500/35 bg-maroon-900/45 text-cream-100 hover:border-gold-400/60 hover:bg-maroon-900/80"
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
                    className="rounded-xl border border-amber-400/50 bg-maroon-900/90 px-3 py-2 text-xs text-amber-200"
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
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold-500 to-gold-400 px-5 py-2.5 text-xs sm:text-sm font-semibold text-maroon-950 shadow-md transition-all hover:from-gold-400 hover:to-gold-300 disabled:cursor-not-allowed disabled:opacity-45 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5 text-maroon-950" aria-hidden="true" />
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
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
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
