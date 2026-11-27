"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Heart } from "lucide-react";
import { WEDDING_CONTENT } from "@/content/wedding";
import { useInvitation } from "@/components/providers/InvitationProvider";
import { TopBar } from "@/components/invitation/TopBar";
import { OrnamentDivider } from "@/components/invitation/Ornament";
import { RevealSection } from "@/components/motion/RevealSection";

export function FamilyPageClient() {
  const { lang } = useInvitation();

  return (
    <div className="flex min-h-screen flex-col bg-cream-50">
      <TopBar />

      <main className="flex-1 mx-auto w-full max-w-5xl px-4 py-12 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-maroon-800 hover:text-maroon-950"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{lang === "hi" ? "मुख्य पृष्ठ पर वापस" : "Back to Home"}</span>
        </Link>

        <div className="mt-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-700">
            {WEDDING_CONTENT.invocation[lang]}
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-maroon-950">
            {lang === "hi" ? "परिवार एवं स्नेहिल आमंत्रण" : "Families & Blessings"}
          </h1>
          <OrnamentDivider className="mt-4" />
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <RevealSection>
            <article className="royal-card-border rounded-3xl bg-white p-8 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
                {WEDDING_CONTENT.couple.groom.relation[lang]}
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-maroon-950">
                {WEDDING_CONTENT.couple.groom.name[lang]}
              </h2>
              <p className="mt-3 text-sm font-medium text-ink-900">
                {lang === "hi" ? "सुपुत्र: " : "Son of "}
                {WEDDING_CONTENT.couple.groom.parents[lang]}
              </p>
              <p className="mt-2 text-xs text-ink-700 leading-relaxed">
                {WEDDING_CONTENT.couple.groom.address[lang]}
              </p>
            </article>
          </RevealSection>

          <RevealSection delay={0.08}>
            <article className="royal-card-border rounded-3xl bg-white p-8 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
                {WEDDING_CONTENT.couple.bride.relation[lang]}
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-maroon-950">
                {WEDDING_CONTENT.couple.bride.name[lang]}
              </h2>
              <p className="mt-3 text-sm font-medium text-ink-900">
                {lang === "hi" ? "सुपुत्री: " : "Daughter of "}
                {WEDDING_CONTENT.couple.bride.parents[lang]}
              </p>
              <p className="mt-2 text-xs text-ink-700 leading-relaxed">
                {WEDDING_CONTENT.couple.bride.address[lang]}
              </p>
            </article>
          </RevealSection>
        </div>

        <RevealSection delay={0.12} className="mt-10">
          <div className="royal-card-border rounded-3xl bg-maroon-950 p-8 sm:p-10 text-center text-cream-50">
            <Heart className="mx-auto h-6 w-6 text-gold-400" aria-hidden="true" />
            <h2 className="mt-3 font-display text-2xl sm:text-3xl font-semibold text-gold-400">
              {lang === "hi" ? "प्रेषक, आकांक्षी एवं दर्शनाभिलाषी" : "Hosts & Well-Wishers"}
            </h2>
            <p className="mt-4 text-sm text-cream-100">
              <strong className="text-white">
                {lang === "hi" ? "प्रेषक: " : "Invited by: "}
                {WEDDING_CONTENT.family.sender.name[lang]}
              </strong>
              {" · "}
              {WEDDING_CONTENT.family.sender.address[lang]}
            </p>
            <p className="mt-4 text-sm text-cream-200/90">
              <span className="font-semibold text-gold-400">
                {lang === "hi" ? "आकांक्षी (Well-wishers): " : "Well-wishers: "}
              </span>
              {WEDDING_CONTENT.family.wellWishers
                .map((w) => w[lang])
                .join(", ")}
            </p>
            <p className="mt-3 text-sm text-cream-200/90 max-w-2xl mx-auto leading-relaxed">
              <span className="font-semibold text-gold-400">
                {lang === "hi" ? "दर्शनाभिलाषी: " : "Darshanabhilashi: "}
              </span>
              {WEDDING_CONTENT.family.darshanabhilashi[lang]}
            </p>
          </div>
        </RevealSection>
      </main>
    </div>
  );
}
