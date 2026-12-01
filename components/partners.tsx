"use client";

import { useI18n } from "@/components/language";
import { hasWhatsappNumber, site, whatsappHref } from "@/lib/site";

export function Partners() {
  const { t } = useI18n();
  const href = whatsappHref(t.partners.message);
  const external = hasWhatsappNumber();

  return (
    <section id="partners" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="overflow-hidden rounded-[2rem] border border-[#25303D] bg-[#171E26] px-6 py-10 text-[#F8FAFC] sm:px-10 sm:py-12">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F59E0B]">{t.partners.kicker}</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">{t.partners.title}</h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[#94A3B8]">{t.partners.lead}</p>
          <ul className="mt-8 grid gap-3 md:grid-cols-2">
            {t.partners.points.map((point) => (
              <li key={point} className="rounded-2xl border border-[#25303D] bg-[#1E2732] px-4 py-4 text-sm leading-6 text-[#F8FAFC]">
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col items-start gap-3">
            <a
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className="inline-flex min-h-12 max-w-full items-center justify-center whitespace-normal rounded-full bg-[#10B981] px-6 py-3 text-center text-sm font-bold leading-5 text-[#08130E] transition hover:bg-[#059669] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
            >
              {t.partners.whatsapp}
            </a>
            {external ? null : <p className="max-w-xl text-sm leading-6 text-[#94A3B8]">{t.partners.fallback}</p>}
            <p className="text-sm text-[#94A3B8]">
              {t.partners.email}{" "}
              <a className="font-semibold underline-offset-2 hover:underline" href={`mailto:${site.supportEmail}`}>
                {site.supportEmail}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
