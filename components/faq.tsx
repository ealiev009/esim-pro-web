"use client";

import Link from "next/link";
import { useI18n } from "@/components/language";

export function Faq() {
  const { t } = useI18n();

  return (
    <section id="faq" className="scroll-mt-24 border-t border-[#25303D] py-20">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#10B981]">{t.faq.kicker}</p>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-4xl">{t.faq.title}</h2>
        <div className="mt-8 grid gap-3">
          {t.faq.items.map((item) => (
            <article key={item.q} className="rounded-3xl border border-[#25303D] bg-[#171E26] px-5 py-4">
              <h3 className="text-base font-bold text-[#F8FAFC]">{item.q}</h3>
              <p className="mt-2 text-sm leading-6 text-[#94A3B8]">{item.a}</p>
            </article>
          ))}
        </div>
        <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
          <li><Link className="text-[#10B981]" href="/terms">{t.footer.terms}</Link></li>
          <li><Link className="text-[#10B981]" href="/privacy">{t.footer.privacy}</Link></li>
          <li><Link className="text-[#10B981]" href="/refund-policy">{t.footer.refund}</Link></li>
        </ul>
      </div>
    </section>
  );
}
