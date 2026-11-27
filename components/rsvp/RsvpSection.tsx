"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, CheckCircle2, HeartHandshake, Send } from "lucide-react";
import { useInvitation } from "@/components/providers/InvitationProvider";
import { formatGuestName } from "@/lib/client/transliterate-hi";
import { OrnamentDivider } from "@/components/invitation/Ornament";
import { KalashMotif } from "@/components/invitation/WeddingMotifs";

type ResponseChoice = "attending" | "not_attending" | "skip";
type FamilySide = "bride" | "groom";

export function RsvpSection() {
  const { lang, guestName: savedGuestName, browserToken, invitationId } =
    useInvitation();
  const prefersReducedMotion = useReducedMotion();

  const [choice, setChoice] = useState<ResponseChoice | null>(null);
  const [draftGuestName, setDraftGuestName] = useState<string | null>(null);
  const [phone, setPhone] = useState("");
  const [side, setSide] = useState<FamilySide>("groom");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState<string>("");
  const [confirmedGuestId, setConfirmedGuestId] = useState<string>("");

  const guestName = draftGuestName ?? savedGuestName;
  const showForm = choice === "attending" || choice === "not_attending";

  const choices: Array<{
    value: ResponseChoice;
    en: string;
    hi: string;
  }> = [
    {
      value: "attending",
      en: "Joyfully Joining the Celebration",
      hi: "खुशी-खुशी समारोह में शामिल होंगे",
    },
    {
      value: "not_attending",
      en: "Regretfully Unable to Attend",
      hi: "खेद है, हम शामिल नहीं हो पाएँगे",
    },
    {
      value: "skip",
      en: "I’ll Respond Later",
      hi: "मैं बाद में जवाब दूँगा/दूँगी",
    },
  ];

  const handleChoiceSelect = async (next: ResponseChoice) => {
    setChoice(next);
    if (status === "error") {
      setStatus("idle");
      setFeedback("");
    }

    if (next === "skip" && browserToken) {
      try {
        await fetch("/api/rsvp", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            response: "skip",
            browserToken,
          }),
        });
      } catch {
        // Non-blocking skip status update
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!choice || choice === "skip") return;

    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          response: choice,
          browserToken: browserToken || undefined,
          guestName: formatGuestName(guestName),
          phone,
          side,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(
          data?.error ||
            (lang === "hi"
              ? "कृपया सभी आवश्यक जानकारी सही ढंग से भरें।"
              : "Please check your details and try again.")
        );
        return;
      }

      setStatus("success");
      setConfirmedGuestId(data?.guestId || invitationId || "");
      if (choice === "attending") {
        setFeedback(
          lang === "hi"
            ? "आपकी उपस्थिति की पुष्टि प्राप्त हो गई है। आपका हार्दिक स्वागत है!"
            : "Thank you! Your attendance has been recorded. We look forward to welcoming you."
        );
      } else {
        setFeedback(
          lang === "hi"
            ? "आपकी सूचना के लिए धन्यवाद। हमें आपकी कमी महसूस होगी।"
            : "Thank you for letting us know. We will miss having you with us."
        );
      }
    } catch {
      setStatus("error");
      setFeedback(
        lang === "hi"
          ? "नेटवर्क या सर्वर त्रुटि। कृपया थोड़ी देर बाद पुनः प्रयास करें।"
          : "Unable to reach the server right now. Please try again shortly."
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

          {status === "success" ? (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              role="status"
              className="mt-6 rounded-2xl border border-emerald-400/60 bg-white/90 p-5 text-center text-emerald-950 shadow-sm"
            >
              <CheckCircle2
                className="mx-auto h-8 w-8 text-emerald-700"
                aria-hidden="true"
              />
              <p className="mt-2 text-sm font-medium">{feedback}</p>
              {confirmedGuestId ? (
                <p className="mt-2.5 inline-block rounded-md border border-gold-500/50 bg-[#fdf8ee] px-3 py-1 font-mono text-xs font-semibold text-maroon-950">
                  {lang === "hi" ? "अतिथि क्रमांक: " : "Guest ID: "}
                  {confirmedGuestId}
                </p>
              ) : null}
              <div>
                <button
                  type="button"
                  onClick={() => {
                    setStatus("idle");
                    setFeedback("");
                  }}
                  className="mt-4 text-xs font-semibold text-maroon-900 underline underline-offset-4 hover:text-maroon-700"
                >
                  {lang === "hi"
                    ? "अपना जवाब बदलें"
                    : "Update your response"}
                </button>
              </div>
            </motion.div>
          ) : (
            <div className="mt-6">
              {/* Three compact, vertically stacked choice buttons */}
              <div
                role="radiogroup"
                aria-label={lang === "hi" ? "आपकी प्रतिक्रिया" : "Your RSVP Choice"}
                className="flex flex-col gap-2.5"
              >
                {choices.map((opt) => {
                  const active = choice === opt.value;
                  return (
                    <motion.button
                      key={opt.value}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
                      onClick={() => handleChoiceSelect(opt.value)}
                      className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-xs sm:text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 ${
                        active
                          ? "border-maroon-900 bg-maroon-900 text-cream-50 shadow-md"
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
                        {active ? <Check className="h-3 w-3 stroke-[3]" /> : null}
                      </span>
                    </motion.button>
                  );
                })}
              </div>

              {/* Neutral Skip for now notice (no form, not counted) */}
              <AnimatePresence mode="wait">
                {choice === "skip" ? (
                  <motion.div
                    key="skip-note"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.2 }}
                    role="status"
                    className="mt-4 rounded-xl border border-gold-500/35 bg-white/75 px-4 py-3 text-center text-xs text-ink-700"
                  >
                    {lang === "hi"
                      ? "कोई बात नहीं—आपका जवाब अभी दर्ज नहीं किया गया है। आप कभी भी ऊपर से विकल्प चुन सकते हैं।"
                      : "No response recorded yet. Whenever you are ready, select one of the options above."}
                  </motion.div>
                ) : null}

                {/* Conditional RSVP Form */}
                {showForm ? (
                  <motion.form
                    key="rsvp-form"
                    initial={
                      prefersReducedMotion
                        ? false
                        : { opacity: 0, height: 0, y: 6 }
                    }
                    animate={{ opacity: 1, height: "auto", y: 0 }}
                    exit={
                      prefersReducedMotion
                        ? undefined
                        : { opacity: 0, height: 0, y: -4 }
                    }
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="mt-5 space-y-4 overflow-hidden border-t border-gold-500/30 pt-5"
                  >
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
                        onChange={(e) => setDraftGuestName(e.target.value)}
                        placeholder={
                          lang === "hi"
                            ? "अपना पूरा नाम लिखें"
                            : "Enter your full name"
                        }
                        className="mt-1.5 w-full rounded-xl border border-gold-500/50 bg-white px-3.5 py-2.5 text-sm text-ink-900 placeholder:text-ink-700/45 focus:border-maroon-800 focus:outline-none focus:ring-2 focus:ring-maroon-800/15"
                      />
                    </div>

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
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXXXXXXX"
                        className="mt-1.5 w-full rounded-xl border border-gold-500/50 bg-white px-3.5 py-2.5 text-sm text-ink-900 placeholder:text-ink-700/45 focus:border-maroon-800 focus:outline-none focus:ring-2 focus:ring-maroon-800/15"
                      />
                    </div>

                    <fieldset>
                      <legend className="block text-xs font-semibold uppercase tracking-wider text-maroon-900">
                        {lang === "hi"
                          ? "आप किस पक्ष से हैं? *"
                          : "Which side are you celebrating with? *"}
                      </legend>
                      <div className="mt-2 grid grid-cols-2 gap-2.5">
                        {(
                          [
                            {
                              value: "groom",
                              en: "Groom’s side",
                              hi: "वर पक्ष",
                            },
                            {
                              value: "bride",
                              en: "Bride’s side",
                              hi: "वधू पक्ष",
                            },
                          ] as const
                        ).map((s) => {
                          const active = side === s.value;
                          return (
                            <label
                              key={s.value}
                              className={`flex cursor-pointer items-center justify-center rounded-xl border px-3 py-2.5 text-center text-xs sm:text-sm font-medium transition-colors ${
                                active
                                  ? "border-maroon-900 bg-maroon-900 text-cream-50"
                                  : "border-gold-500/45 bg-white text-maroon-950 hover:bg-cream-100"
                              }`}
                            >
                              <input
                                type="radio"
                                name="rsvp_side"
                                value={s.value}
                                checked={active}
                                onChange={() => setSide(s.value)}
                                className="sr-only"
                              />
                              <span>{s[lang]}</span>
                            </label>
                          );
                        })}
                      </div>
                    </fieldset>

                    {status === "error" && feedback ? (
                      <div
                        role="alert"
                        className="rounded-xl border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs sm:text-sm text-red-900"
                      >
                        {feedback}
                      </div>
                    ) : null}

                    <motion.button
                      type="submit"
                      disabled={status === "submitting"}
                      whileTap={
                        status !== "submitting" && !prefersReducedMotion
                          ? { scale: 0.985 }
                          : undefined
                      }
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-maroon-900 to-maroon-800 px-5 py-3 text-sm font-semibold text-cream-50 shadow-md hover:from-maroon-950 hover:to-maroon-900 disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                    >
                      <Send className="h-4 w-4 text-gold-400" aria-hidden="true" />
                      <span>
                        {status === "submitting"
                          ? lang === "hi"
                            ? "भेजा जा रहा है..."
                            : "Submitting..."
                          : lang === "hi"
                            ? "मेरा जवाब भेजें"
                            : "Send My Reply"}
                      </span>
                    </motion.button>
                  </motion.form>
                ) : null}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
