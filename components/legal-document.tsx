"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useI18n } from "@/components/language";
import { legalDocuments } from "@/lib/legal";

type Kind = "terms" | "privacy" | "refund";

export function LegalDocument({ kind }: { kind: Kind }) {
  const { locale, t } = useI18n();
  const titles = {
    terms: t.legal.termsTitle,
    privacy: t.legal.privacyTitle,
    refund: t.legal.refundTitle,
  };
  const leads = {
    terms: t.legal.termsLead,
    privacy: t.legal.privacyLead,
    refund: t.legal.refundLead,
  };
  const title = titles[kind];
  const lead = leads[kind];
  const blocks = legalDocuments[locale][kind];

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      document.title = `${title} · ESIM PRO`;
    });
    return () => cancelAnimationFrame(frame);
  }, [title]);

  return (
    <article className="mx-auto max-w-3xl px-5 py-14">
      <Link href="/" className="text-sm font-semibold text-[#10B981] hover:underline">
        {t.legal.back}
      </Link>
      <p className="mt-8 text-xs font-bold uppercase tracking-[0.16em] text-[#10B981]">{t.legal.updated}</p>
      <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#F8FAFC]">{title}</h1>
      <p className="mt-4 text-lg leading-8 text-[#94A3B8]">{lead}</p>
      <div className="mt-10 space-y-8">
        {blocks.map((block) => (
          <section key={block.title}>
            <h2 className="text-xl font-bold text-[#F8FAFC]">{block.title}</h2>
            <div className="mt-3 space-y-3">
              {block.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-base leading-7 text-[#94A3B8]">
                  {paragraph}
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
