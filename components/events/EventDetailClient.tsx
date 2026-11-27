"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CalendarPlus,
  Car,
  Clock,
  ExternalLink,
  MapPin,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { WEDDING_CONTENT, type WeddingEvent } from "@/content/wedding";
import { useInvitation } from "@/components/providers/InvitationProvider";
import { TopBar } from "@/components/invitation/TopBar";
import { GoldenParticles } from "@/components/invitation/GoldenParticles";
import { OrnamentDivider } from "@/components/invitation/Ornament";
import {
  BaraatMotif,
  DholMotif,
  HaldiKalashMotif,
  KalashMotif,
  MatkorMotif,
  ShehnaiMotif,
  ShriGaneshMotif,
} from "@/components/invitation/WeddingMotifs";

function getAllDayRange(dateIso: string): { start: string; end: string } {
  const start = dateIso.replace(/-/g, "");
  const d = new Date(`${dateIso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return { start, end: `${y}${m}${day}` };
}

function buildGoogleCalendarUrl(event: WeddingEvent, lang: "en" | "hi"): string | null {
  if (!event.dateIso) return null;
  const { start, end } = getAllDayRange(event.dateIso);
  const title = `${WEDDING_CONTENT.couple.line[lang]} — ${event.name[lang]}`;
  const location = event.venue
    ? `${event.venue.name[lang]}, ${event.venue.address[lang]}`
    : "";
  const details =
    event.slug === "wedding"
      ? WEDDING_CONTENT.processionNote[lang]
      : event.subtitle[lang];

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${start}/${end}`,
    details,
  });
  if (location) {
    params.set("location", location);
  }
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function downloadEventIcs(event: WeddingEvent, lang: "en" | "hi") {
  if (!event.dateIso) return;
  const { start, end } = getAllDayRange(event.dateIso);
  const summary = `${WEDDING_CONTENT.couple.line[lang]} - ${event.name[lang]}`;
  const location = event.venue
    ? `${event.venue.name[lang]}, ${event.venue.address[lang]}`
    : "";
  const description =
    event.slug === "wedding"
      ? `${WEDDING_CONTENT.processionNote[lang]} (${event.timeSummary?.[lang] || ""})`
      : event.subtitle[lang];

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//AbhishekAndDivya//WeddingInvitation//EN",
    "BEGIN:VEVENT",
    `UID:${event.id}-${start}@wedding`,
    "DTSTAMP:20261127T000000Z",
    `DTSTART;VALUE=DATE:${start}`,
    `DTEND;VALUE=DATE:${end}`,
    `SUMMARY:${summary}`,
    location ? `LOCATION:${location}` : "",
    `DESCRIPTION:${description}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].filter(Boolean);

  const blob = new Blob([lines.join("\r\n")], {
    type: "text/calendar;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${event.slug}-${event.dateIso}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

const EVENT_THEMES: Record<
  WeddingEvent["accentMotif"],
  {
    heroBg: string;
    badgeBg: string;
    accentText: string;
    cardBorder: string;
  }
> = {
  kalash: {
    heroBg: "from-maroon-950 via-maroon-900 to-maroon-950",
    badgeBg: "bg-maroon-900 text-gold-400",
    accentText: "text-gold-400",
    cardBorder: "border-gold-500/45",
  },
  matkor: {
    heroBg: "from-[#3b1c12] via-[#5c2c1b] to-[#2e150d]",
    badgeBg: "bg-[#5c2c1b] text-amber-200",
    accentText: "text-amber-300",
    cardBorder: "border-amber-600/40",
  },
  haldi: {
    heroBg: "from-[#5c3305] via-[#8c520a] to-[#4a2804]",
    badgeBg: "bg-[#7c4708] text-amber-100",
    accentText: "text-amber-200",
    cardBorder: "border-amber-500/50",
  },
  mandap: {
    heroBg: "from-maroon-950 via-maroon-900 to-maroon-950",
    badgeBg: "bg-maroon-900 text-gold-400",
    accentText: "text-gold-400",
    cardBorder: "border-gold-500/55",
  },
};

export function EventDetailClient({ event }: { event: WeddingEvent }) {
  const { lang } = useInvitation();
  const prefersReducedMotion = useReducedMotion();
  const theme = EVENT_THEMES[event.accentMotif];
  const googleCalUrl = buildGoogleCalendarUrl(event, lang);
  const isDateConfirmed = Boolean(event.dateIso);

  const HeroMotif =
    event.accentMotif === "matkor"
      ? MatkorMotif
      : event.accentMotif === "haldi"
        ? HaldiKalashMotif
        : event.accentMotif === "mandap"
          ? ShriGaneshMotif
          : KalashMotif;

  return (
    <div className="flex min-h-screen flex-col bg-cream-50 text-ink-900">
      <TopBar />

      {/* Dramatic Event-Themed Hero */}
      <section
        className={`relative overflow-hidden bg-gradient-to-b ${theme.heroBg} px-4 py-12 sm:px-6 sm:py-16 text-center text-cream-50`}
      >
        <GoldenParticles />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 sm:inset-5 rounded-3xl border border-gold-400/25"
        />

        {/* Side decorative motifs */}
        <motion.div
          aria-hidden="true"
          animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
          className={`pointer-events-none hidden sm:block absolute left-10 top-1/2 -translate-y-1/2 ${theme.accentText} opacity-35`}
        >
          {event.accentMotif === "kalash" ? (
            <DholMotif className="h-9 w-9" />
          ) : (
            <ShehnaiMotif className="h-9 w-9" />
          )}
        </motion.div>

        <motion.div
          aria-hidden="true"
          animate={prefersReducedMotion ? undefined : { y: [0, 4, 0] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
          className={`pointer-events-none hidden sm:block absolute right-10 top-1/2 -translate-y-1/2 ${theme.accentText} opacity-35`}
        >
          <ShehnaiMotif className="h-9 w-9 rotate-12" />
        </motion.div>

        <div className="relative z-10 mx-auto max-w-3xl">
          <div className="flex justify-start mb-4">
            <Link
              href="/#celebrations"
              className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/35 bg-black/20 px-3.5 py-1.5 text-xs font-medium text-cream-100 hover:bg-black/35 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {lang === "hi" ? "निमंत्रण पर वापस जाएं" : "Back to Invitation"}
              </span>
            </Link>
          </div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center"
          >
            <HeroMotif className={`h-12 w-12 sm:h-14 sm:w-14 ${theme.accentText}`} />
            <p className={`mt-2 text-xs uppercase tracking-[0.26em] ${theme.accentText}`}>
              {WEDDING_CONTENT.heading[lang]}
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-white">
              {event.name[lang]}
            </h1>
            <p className="mt-2 max-w-xl text-sm sm:text-base text-cream-100/90">
              {event.subtitle[lang]}
            </p>

            {/* Warm Welcome Greeting */}
            <p className="mt-3 max-w-lg text-xs sm:text-sm font-medium italic text-gold-300/95 leading-relaxed">
              {event.welcomeSentence[lang]}
            </p>

            {/* Event Sher / Shayari */}
            <div className="mt-4 max-w-md mx-auto rounded-2xl border border-gold-400/30 bg-black/25 px-4 py-3 backdrop-blur-sm">
              <p
                className={`text-xs sm:text-sm font-medium leading-relaxed whitespace-pre-line ${
                  lang === "hi"
                    ? "font-[family-name:var(--font-devanagari)] text-gold-200"
                    : "font-serif italic text-cream-100"
                }`}
              >
                {event.sher[lang]}
              </p>
            </div>
          </motion.div>

          {event.accentMotif === "mandap" ? (
            <div className="mt-6 flex justify-center text-gold-400/70">
              <BaraatMotif className="h-6 w-48" />
            </div>
          ) : null}
        </div>
      </section>

      <main className="flex-1 mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
        <motion.article
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className={`royal-card-border rounded-3xl border ${theme.cardBorder} bg-white p-6 sm:p-10`}
        >
          <OrnamentDivider className="mb-6" />

          <div className="space-y-5">
            {/* Ceremony Description */}
            <div className="rounded-2xl border border-gold-500/30 bg-cream-100/40 p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-maroon-900">
                {lang === "hi" ? "मांगलिक प्रसंग" : "About the Ceremony"}
              </p>
              <p className="mt-2 text-sm text-ink-900 leading-relaxed">
                {event.description[lang]}
              </p>
            </div>

            {/* Date */}
            <div className="rounded-2xl border border-gold-500/30 bg-cream-100/60 p-5">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-maroon-900">
                <Calendar className="h-4 w-4 text-maroon-800" aria-hidden="true" />
                <span>{lang === "hi" ? "तिथि एवं दिन" : "Date & Day"}</span>
              </div>
              <p className="mt-1.5 text-base sm:text-lg font-medium text-ink-900">
                {event.slug === "dhanbatti" ? (
                  <>
                    <span className="font-mono font-semibold text-maroon-950">XX-12-2026</span>
                    <span className="ml-2 text-xs text-ink-700 italic">
                      ({lang === "hi" ? "संकेतक — निर्धारण उपरांत बदला जाएगा" : "Placeholder — to be replaced once confirmed"})
                    </span>
                  </>
                ) : (
                  `${event.printedDate}${
                    event.weekday ? ` · ${event.weekday[lang]}` : ""
                  }`
                )}
              </p>
            </div>

            {/* Timing / Schedule */}
            {event.slug === "dhanbatti" ? (
              <div className="rounded-2xl border border-gold-500/30 bg-cream-100/60 p-5">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-maroon-900">
                  <Clock className="h-4 w-4 text-maroon-800" aria-hidden="true" />
                  <span>{lang === "hi" ? "समय निर्धारण" : "Time & Schedule"}</span>
                </div>
                <p className="mt-1.5 text-sm font-medium text-ink-900">
                  <span className="font-mono font-semibold text-maroon-950">XX hr XX min</span>
                  <span className="ml-2 text-xs text-ink-700 italic">
                    ({lang === "hi" ? "संकेतक — समय निर्धारण उपरांत बदला जाएगा" : "Placeholder — to be replaced once confirmed"})
                  </span>
                </p>
                <p className="mt-2 text-xs text-ink-700 leading-relaxed">
                  {lang === "hi"
                    ? "परिवार द्वारा समय सारिणी निश्चित होने पर यहाँ अद्यतन की जाएगी।"
                    : "The family will share the confirmed ceremony timing in due course."}
                </p>
              </div>
            ) : event.scheduleItems.length > 0 ? (
              <div className="rounded-2xl border border-gold-500/30 bg-cream-100/60 p-5">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-maroon-900">
                  <Clock className="h-4 w-4 text-maroon-800" aria-hidden="true" />
                  <span>{lang === "hi" ? "कार्यक्रम समय" : "Schedule"}</span>
                </div>
                <ul className="mt-3 space-y-2.5">
                  {event.scheduleItems.map((item) => (
                    <li
                      key={item.label.en}
                      className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 border-b border-gold-500/15 pb-2.5 last:border-b-0 last:pb-0 text-sm"
                    >
                      <span className="text-ink-900">{item.label[lang]}</span>
                      <span className="font-semibold text-maroon-900">
                        {item.time[lang]}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="rounded-2xl border border-gold-500/30 bg-cream-100/60 p-5">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-maroon-900">
                  <Clock className="h-4 w-4 text-maroon-800" aria-hidden="true" />
                  <span>{lang === "hi" ? "समय विवरण" : "Ceremony Timing"}</span>
                </div>
                <p className="mt-1.5 text-sm text-ink-700">
                  {lang === "hi"
                    ? "समय निर्धारण की जानकारी परिवार द्वारा शीघ्र साझा की जाएगी।"
                    : "Ceremony timing will be shared by the family later."}
                </p>
              </div>
            )}

            {/* Location / Venue */}
            {event.venue ? (
              <div className="rounded-2xl border border-gold-500/30 bg-cream-100/60 p-5">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-maroon-900">
                  <MapPin className="h-4 w-4 text-maroon-800" aria-hidden="true" />
                  <span>{lang === "hi" ? "कार्यक्रम स्थल" : "Venue"}</span>
                </div>
                <p className="mt-2 font-display text-lg font-semibold text-maroon-950">
                  {event.venue.name[lang]}
                </p>
                <p className="mt-1 text-sm text-ink-700 leading-relaxed">
                  {event.venue.address[lang]}
                </p>

                {event.slug === "wedding" ? (
                  <p className="mt-3 flex items-start gap-2 rounded-xl bg-white/80 p-3 text-xs text-ink-800 border border-gold-500/20">
                    <Car className="mt-0.5 h-4 w-4 shrink-0 text-maroon-800" aria-hidden="true" />
                    <span>{WEDDING_CONTENT.processionNote[lang]}</span>
                  </p>
                ) : null}

                <div className="mt-4 flex flex-wrap gap-2.5">
                  <a
                    href={event.venue.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-maroon-900 px-4 py-2 text-xs font-semibold text-white hover:bg-maroon-800 transition-colors"
                  >
                    <MapPin className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
                    <span>
                      {lang === "hi" ? "मानचित्र खोलें" : "Open Banquet Map"}
                    </span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>

                  {event.slug === "wedding" ? (
                    <>
                      <a
                        href={WEDDING_CONTENT.locations.groomResidence.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-maroon-900/35 bg-white px-4 py-2 text-xs font-semibold text-maroon-900 hover:bg-cream-100 transition-colors"
                      >
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {lang === "hi" ? "वर निवास मानचित्र" : "Groom's Residence Map"}
                        </span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                      <a
                        href={WEDDING_CONTENT.locations.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-gold-600/50 bg-cream-100 px-4 py-2 text-xs font-semibold text-maroon-950 hover:bg-cream-200 transition-colors"
                      >
                        <Car className="h-3.5 w-3.5 text-maroon-800" aria-hidden="true" />
                        <span>
                          {lang === "hi" ? "रास्ता देखें" : "Get Directions"}
                        </span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </>
                  ) : null}
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-gold-500/30 bg-cream-100/60 p-5">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-maroon-900">
                  <MapPin className="h-4 w-4 text-maroon-800" aria-hidden="true" />
                  <span>{lang === "hi" ? "स्थल विवरण" : "Location"}</span>
                </div>
                <p className="mt-1.5 text-sm text-ink-700">
                  {lang === "hi"
                    ? "स्थान का विवरण परिवार द्वारा बाद में साझा किया जाएगा।"
                    : "Venue details will be shared by the family later."}
                </p>
              </div>
            )}

            {/* Calendar Actions */}
            <div className="rounded-2xl border border-gold-500/30 bg-cream-100/40 p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-maroon-900">
                {lang === "hi" ? "कैलेंडर में जोड़ें" : "Add to Calendar"}
              </p>

              {isDateConfirmed && googleCalUrl ? (
                <div className="mt-3 flex flex-wrap gap-3">
                  <a
                    href={googleCalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-maroon-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-maroon-800 transition-colors"
                  >
                    <CalendarPlus className="h-4 w-4 text-gold-400" aria-hidden="true" />
                    <span>
                      {lang === "hi" ? "Google कैलेंडर" : "Google Calendar"}
                    </span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => downloadEventIcs(event, lang)}
                    className="inline-flex items-center gap-2 rounded-full border border-maroon-900/35 bg-white px-5 py-2.5 text-xs font-semibold text-maroon-900 hover:bg-cream-100 transition-colors"
                  >
                    <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {lang === "hi"
                        ? ".ics फ़ाइल डाउनलोड करें"
                        : "Download .ics"}
                    </span>
                  </button>
                </div>
              ) : (
                <div className="mt-3 space-y-2">
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      disabled
                      className="inline-flex cursor-not-allowed items-center gap-2 rounded-full bg-maroon-900/35 px-5 py-2.5 text-xs font-semibold text-white/80"
                    >
                      <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {lang === "hi" ? "Google कैलेंडर" : "Google Calendar"}
                      </span>
                    </button>
                    <button
                      type="button"
                      disabled
                      className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-maroon-900/20 bg-white/60 px-5 py-2.5 text-xs font-semibold text-ink-700/60"
                    >
                      <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {lang === "hi"
                          ? ".ics फ़ाइल डाउनलोड करें"
                          : "Download .ics"}
                      </span>
                    </button>
                  </div>
                  <p className="text-xs text-ink-700">
                    {lang === "hi"
                      ? "तिथि की पुष्टि होने के बाद कैलेंडर विकल्प सक्रिय हो जाएगा।"
                      : "Calendar actions are disabled until this event's date is confirmed."}
                  </p>
                </div>
              )}
            </div>

            <div className="pt-2 text-center">
              <Link
                href="/#rsvp"
                className="inline-flex items-center rounded-full bg-gold-500 px-7 py-2.5 text-xs sm:text-sm font-semibold text-maroon-950 hover:bg-gold-400 transition-colors"
              >
                {lang === "hi" ? "उपस्थिति दर्ज करें" : "Confirm Attendance"}
              </Link>
            </div>
          </div>
        </motion.article>

        {/* Other Celebrations Navigation */}
        <nav
          aria-label={lang === "hi" ? "अन्य कार्यक्रम" : "Other events"}
          className="mt-8"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-700">
            {lang === "hi" ? "अन्य मांगलिक कार्यक्रम" : "Other Celebrations"}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {WEDDING_CONTENT.events
              .filter((e) => e.slug !== event.slug)
              .map((other) => (
                <Link
                  key={other.slug}
                  href={`/events/${other.slug}`}
                  className="rounded-full border border-gold-500/50 bg-white px-4 py-1.5 text-xs font-medium text-maroon-900 hover:bg-cream-100 transition-colors"
                >
                  {other.name[lang]}
                </Link>
              ))}
          </div>
        </nav>
      </main>
    </div>
  );
}
