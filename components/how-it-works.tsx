"use client";

import { useI18n } from "@/components/language";

export function HowItWorks() {
  const { t } = useI18n();

  return (
    <section id="how" className="scroll-mt-20 border-t border-[#25303D] bg-[#0F141A] py-20">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#10B981]">{t.how.kicker}</p>
        <h2 className="mt-3 max-w-xl text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-4xl">{t.how.title}</h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-[#94A3B8]">{t.how.lead}</p>
        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {t.how.steps.map((step, index) => (
            <li key={step.title} className="rounded-3xl border border-[#25303D] bg-[#171E26] p-6">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#10B981] text-sm font-extrabold text-[#08130E]">
                0{index + 1}
              </span>
              <h3 className="mt-5 text-balance text-lg font-bold leading-snug text-[#F8FAFC]">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#94A3B8]">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
