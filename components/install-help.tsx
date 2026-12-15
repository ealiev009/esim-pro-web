"use client";

import Link from "next/link";
import { useI18n } from "@/components/language";

export function InstallHelp() {
  const { t } = useI18n();
  const copy = t.installHelp;

  return (
    <section id="install" className="scroll-mt-24 border-t border-[#25303D] bg-[#0F141A] py-20">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#10B981]">{copy.kicker}</p>
        <h2 className="mt-3 max-w-3xl text-balance text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-4xl">{copy.title}</h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-[#94A3B8]">{copy.lead}</p>
        <p className="mt-3 max-w-2xl text-base leading-7 text-[#F8FAFC]">{copy.sameCountry}</p>
        <Link href="/setup" className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-[#10B981] px-5 py-2.5 text-sm font-bold text-[#08130E]">
          {copy.guide}
        </Link>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <article className="rounded-3xl border border-[#25303D] bg-[#171E26] p-6">
            <h3 className="text-lg font-bold text-[#F8FAFC]">{copy.qrTitle}</h3>
            <p className="mt-2 text-sm leading-6 text-[#94A3B8]">{copy.qrText}</p>
          </article>
          <article className="rounded-3xl border border-[#25303D] bg-[#171E26] p-6">
            <h3 className="text-lg font-bold text-[#F8FAFC]">{copy.quickTitle}</h3>
            <p className="mt-2 text-sm leading-6 text-[#94A3B8]">{copy.quickText}</p>
          </article>
        </div>
        <article className="mt-4 rounded-3xl border border-[#25303D] bg-[#171E26] p-6">
          <h3 className="text-lg font-bold text-[#F8FAFC]">{copy.troubleTitle}</h3>
          <ul className="mt-4 space-y-3">
            {copy.trouble.map((item) => (
              <li key={item} className="text-sm leading-6 text-[#94A3B8]">{item}</li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
