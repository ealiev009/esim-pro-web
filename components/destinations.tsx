"use client";

import { useEffect, useId, useState } from "react";
import { DownloadApk } from "@/components/download-apk";
import { Flag } from "@/components/flag";
import { useI18n } from "@/components/language";
import { formatData, formatDays, formatPrice } from "@/lib/format";
import { plans, type Plan } from "@/lib/plans";

export function Destinations() {
  const { locale, t } = useI18n();
  const [selected, setSelected] = useState<Plan | null>(null);
  const titleId = useId();

  useEffect(() => {
    if (!selected) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  return (
    <section id="plans" className="scroll-mt-20 border-t border-[#25303D] bg-[#0F141A] py-20">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#10B981]">{t.plans.kicker}</p>
        <div className="mt-3 flex max-w-2xl flex-col gap-3">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-4xl">{t.plans.title}</h2>
          <p className="text-base leading-7 text-[#94A3B8]">{t.plans.lead}</p>
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan) => (
            <li key={plan.id}>
              <article className="flex h-full flex-col rounded-3xl border border-[#25303D] bg-[#171E26] p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Flag id={plan.id} className="h-8 w-11" />
                    <div>
                      <h3 className="text-lg font-bold text-[#F8FAFC]">{plan.names[locale]}</h3>
                      <p className="text-sm text-[#94A3B8]">
                        {formatData(plan.dataGb, locale)} · {formatDays(plan.days, locale)}
                      </p>
                    </div>
                  </div>
                  <p className="text-right">
                    <span className="block text-[11px] font-semibold uppercase tracking-wide text-[#94A3B8]">{t.plans.from}</span>
                    <span className="text-lg font-extrabold text-[#F59E0B]">
                      {formatPrice(plan.priceUsd, locale)}
                    </span>
                  </p>
                </div>
                <ul className="mt-4 space-y-2">
                  {plan.tiers.map((tier) => (
                    <li key={`${tier.dataGb}-${tier.days}`} className="flex items-center justify-between gap-3 rounded-2xl border border-[#25303D] bg-[#1E2732] px-3 py-2 text-sm">
                      <span className="text-[#F8FAFC]">
                        {formatData(tier.dataGb, locale)} · {formatDays(tier.days, locale)}
                      </span>
                      <span className="font-extrabold text-[#F59E0B]">{formatPrice(tier.priceUsd, locale)}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 break-words text-xs font-semibold uppercase leading-5 tracking-wide text-[#10B981]">{t.plans.cardPay}</p>
                <button
                  type="button"
                  onClick={() => setSelected(plan)}
                  className="mt-auto inline-flex min-h-11 w-full items-center justify-center whitespace-normal rounded-full bg-[#10B981] px-4 py-2.5 text-center text-sm font-bold leading-5 text-[#08130E] transition hover:bg-[#059669] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
                >
                  {t.plans.choose}
                </button>
              </article>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-3xl text-sm leading-6 text-[#94A3B8]">{t.plans.note}</p>
      </div>

      {selected ? (
        <div className="fixed inset-0 z-50 grid place-items-end bg-black/70 p-4 sm:place-items-center" onClick={() => setSelected(null)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="w-full max-w-md rounded-3xl border border-[#25303D] bg-[#1E2732] p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#10B981]">{t.plans.dialogLabel}</p>
                <h3 id={titleId} className="mt-2 flex items-center gap-3 text-2xl font-extrabold text-[#F8FAFC]">
                  <Flag id={selected.id} />
                  {selected.names[locale]}
                </h3>
              </div>
              <button
                type="button"
                autoFocus
                onClick={() => setSelected(null)}
                className="rounded-full px-3 py-1.5 text-sm font-semibold text-[#94A3B8] hover:bg-[#171E26]"
              >
                {t.plans.close}
              </button>
            </div>
            <p className="mt-4 text-3xl font-extrabold text-[#F59E0B]">{formatPrice(selected.priceUsd, locale)}</p>
            <p className="mt-1 text-sm text-[#94A3B8]">
              {formatData(selected.dataGb, locale)} · {formatDays(selected.days, locale)}
              {selected.detail ? ` · ${selected.detail[locale]}` : ""}
            </p>
            <p className="mt-4 text-sm leading-6 text-[#94A3B8]">{t.plans.includes}</p>
            <p className="mt-2 text-sm leading-6 text-[#94A3B8]">{t.plans.validity}</p>
            <p className="mt-2 text-sm leading-6 text-[#94A3B8]">{t.plans.inApp}</p>
            <div className="mt-6">
              <DownloadApk />
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
