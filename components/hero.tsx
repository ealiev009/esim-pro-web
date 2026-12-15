"use client";

import { DownloadApk } from "@/components/download-apk";
import { PhoneMock } from "@/components/phone-mock";
import { useI18n } from "@/components/language";
import { whatsappHref } from "@/lib/site";

export function Hero() {
  const { t } = useI18n();

  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.14),transparent_70%)]" />
        <div className="absolute right-0 top-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.12),transparent_68%)]" />
      </div>
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(280px,0.8fr)] lg:pb-24 lg:pt-20">
        <div>
          <p className="text-sm font-bold tracking-[0.14em] text-[#10B981]">{t.hero.eyebrow}</p>
          <h1 className="mt-4 max-w-xl text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-[3.4rem]">
            {t.hero.title}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-[#94A3B8]">{t.hero.lead}</p>
          <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              className="inline-flex min-h-12 max-w-full items-center justify-center whitespace-normal rounded-full bg-[#10B981] px-6 py-3 text-center text-sm font-bold leading-5 text-[#08130E] shadow-[0_14px_30px_-14px_rgba(16,185,129,0.7)] transition hover:bg-[#059669] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
              href="#plans"
            >
              {t.hero.choose}
            </a>
            <DownloadApk variant="secondary" />
            <a
              className="inline-flex min-h-12 max-w-full items-center justify-center whitespace-normal rounded-full border border-[#25303D] bg-[#171E26] px-5 py-3 text-center text-sm font-semibold leading-5 text-[#F8FAFC]"
              href={whatsappHref(t.supportCta)}
            >
              {t.supportCta}
            </a>
            <button
              type="button"
              disabled
              className="inline-flex min-h-12 max-w-full items-center justify-center whitespace-normal rounded-full border border-[#25303D] bg-[#171E26] px-5 py-3 text-center text-sm font-semibold leading-5 text-[#94A3B8]"
            >
              {t.hero.stores}
            </button>
          </div>
          <ul className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {t.hero.points.map((point) => (
              <li key={point} className="inline-flex items-center gap-2 text-sm font-medium text-[#94A3B8]">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-[rgba(16,185,129,0.14)] text-[#10B981]" aria-hidden="true">
                  <svg viewBox="0 0 16 16" className="h-3 w-3">
                    <path d="M3.5 8.2 6.4 11l6.1-6.2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>
        <PhoneMock />
      </div>
    </section>
  );
}
