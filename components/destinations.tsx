"use client";

import { useCallback, useEffect, useId, useState } from "react";
import Image from "next/image";
import { DownloadApk } from "@/components/download-apk";
import { Flag } from "@/components/flag";
import { GuestCheckout } from "@/components/guest-checkout";
import { useI18n } from "@/components/language";
import { formatAzn, formatData, formatDays, formatPrice } from "@/lib/format";
import { plans, type Plan, type PlanTier } from "@/lib/plans";

export function Destinations() {
  const { locale, t } = useI18n();
  const [selected, setSelected] = useState<{ plan: Plan; tier: PlanTier } | null>(null);
  const [chargedUsd, setChargedUsd] = useState<number | null>(null);
  const [query, setQuery] = useState("");
  const rememberPrice = useCallback((usd: number) => {
    setChargedUsd((current) => (current === usd ? current : usd));
  }, []);
  const titleId = useId();

  const openPlan = (plan: Plan, tier: PlanTier) => {
    setChargedUsd(null);
    setSelected({ plan, tier });
  };

  useEffect(() => {
    if (!selected) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setChargedUsd(null);
        setSelected(null);
      }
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
          <p className="text-sm leading-6 text-[#F59E0B]">{t.plans.starts}</p>
        </div>
        <label className="mt-8 block max-w-md text-sm font-semibold text-[#F8FAFC]" htmlFor="plan-search">
          {t.plans.search}
          <input
            id="plan-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="mt-2 h-11 w-full rounded-2xl border border-[#25303D] bg-[#171E26] px-3 text-sm font-medium text-[#F8FAFC] outline-none focus:border-[#10B981]"
          />
        </label>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {plans.filter((plan) => plan.names[locale].toLowerCase().includes(query.trim().toLowerCase())).map((plan) => (
            <li key={plan.id}>
              <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-[#25303D] bg-[#171E26]">
                <div className="relative h-40">
                  <Image
                    src={plan.photo.src}
                    alt={plan.photo.city[locale]}
                    fill
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 360px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#171E26] via-[#0F141A]/80 to-[#0F141A]/35" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                    <div className="flex min-w-0 items-center gap-3">
                      <Flag id={plan.id} className="h-8 w-11" />
                      <div className="min-w-0">
                        <h3 className="truncate text-lg font-bold text-[#F8FAFC]">{plan.names[locale]}</h3>
                        <p className="truncate text-sm text-[#E2E8F0]">{plan.photo.city[locale]}</p>
                      </div>
                    </div>
                    <p className="shrink-0 text-right">
                      <span className="block text-[11px] font-semibold uppercase tracking-wide text-[#E2E8F0]">{t.plans.from}</span>
                      <span className="text-lg font-extrabold text-[#F59E0B]">{formatPrice(plan.priceUsd, locale)}</span>
                      {locale === "az" ? null : (
                        <span className="block text-xs font-semibold text-[#F8FAFC]">
                          {formatAzn(plan.priceUsd)}
                          <span className="mt-0.5 block text-[10px] font-medium uppercase tracking-wide text-[#E2E8F0]">{t.plans.charged}</span>
                        </span>
                      )}
                    </p>
                  </div>
                </div>
                <div className="flex flex-1 flex-col px-5 pb-5">
                <ul className="space-y-2">
                  {plan.tiers.map((tier) => (
                    <li key={`${tier.dataGb}-${tier.days}`}>
                      <button
                        type="button"
                        onClick={() => openPlan(plan, tier)}
                        className="flex w-full items-center justify-between gap-3 rounded-2xl border border-[#25303D] bg-[#1E2732] px-3 py-2 text-left text-sm transition hover:border-[#10B981]"
                      >
                        <span className="text-[#F8FAFC]">
                          {formatData(tier.dataGb, locale)} · {formatDays(tier.days, locale)}
                        </span>
                        <span className="text-right">
                          <span className="block font-extrabold text-[#F59E0B]">{formatPrice(tier.priceUsd, locale)}</span>
                          {locale === "az" ? null : (
                            <span className="block text-xs font-semibold text-[#F8FAFC]">{formatAzn(tier.priceUsd)}</span>
                          )}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-xs leading-5 text-[#94A3B8]">{t.installHelp.sameCountry}</p>
                <p className="mt-2 break-words text-xs font-semibold uppercase leading-5 tracking-wide text-[#10B981]">{t.plans.cardPay}</p>
                <button
                  type="button"
                  onClick={() => openPlan(plan, plan.tiers[0])}
                  className="mt-auto inline-flex min-h-11 w-full items-center justify-center whitespace-normal rounded-full bg-[#10B981] px-4 py-2.5 text-center text-sm font-bold leading-5 text-[#08130E] transition hover:bg-[#059669] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
                >
                  {t.plans.choose}
                </button>
                </div>
              </article>
            </li>
          ))}
        </ul>
        {plans.every((plan) => !plan.names[locale].toLowerCase().includes(query.trim().toLowerCase())) ? (
          <p className="mt-6 text-sm text-[#94A3B8]">{t.plans.emptySearch}</p>
        ) : null}
        <p className="mt-6 max-w-3xl text-sm leading-6 text-[#94A3B8]">{t.plans.note}</p>
        <p className="mt-2 text-xs text-[#94A3B8]">{t.plans.photos}</p>
      </div>

      {selected ? (
        <div className="fixed inset-0 z-50 grid place-items-end bg-black/70 p-4 sm:place-items-center" onClick={() => { setChargedUsd(null); setSelected(null); }}>
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="max-h-[min(100dvh-2rem,44rem)] w-full max-w-md overflow-y-auto rounded-3xl border border-[#25303D] bg-[#1E2732] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative h-36">
              <Image
                src={selected.plan.photo.src}
                alt={selected.plan.photo.city[locale]}
                fill
                sizes="(max-width: 768px) 100vw, 28rem"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E2732] via-[#0F141A]/75 to-[#0F141A]/30" />
            </div>
            <div className="p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#10B981]">{t.plans.dialogLabel}</p>
                <h3 id={titleId} className="mt-2 flex items-center gap-3 text-2xl font-extrabold text-[#F8FAFC]">
                  <Flag id={selected.plan.id} />
                  {selected.plan.names[locale]}
                </h3>
                <p className="mt-1 text-sm text-[#E2E8F0]">{selected.plan.photo.city[locale]}</p>
              </div>
              <button
                type="button"
                autoFocus
                onClick={() => { setChargedUsd(null); setSelected(null); }}
                className="rounded-full px-3 py-1.5 text-sm font-semibold text-[#94A3B8] hover:bg-[#171E26]"
              >
                {t.plans.close}
              </button>
            </div>
            <p className="mt-4 text-3xl font-extrabold text-[#F59E0B]">{formatPrice(chargedUsd ?? selected.tier.priceUsd, locale)}</p>
            <p className="mt-1 text-sm text-[#94A3B8]">
              {formatData(selected.tier.dataGb, locale)} · {formatDays(selected.tier.days, locale)}
              {selected.plan.detail ? ` · ${selected.plan.detail[locale]}` : ""}
            </p>
            <p className="mt-4 text-sm leading-6 text-[#94A3B8]">{t.plans.includes}</p>
            <p className="mt-2 text-sm leading-6 text-[#94A3B8]">{t.plans.validity}</p>
            <p className="mt-2 text-sm leading-6 text-[#94A3B8]">{t.plans.inApp}</p>
            <GuestCheckout
              amountUsd={selected.tier.priceUsd}
              onPrice={rememberPrice}
              planName={`${selected.plan.names[locale]} ${formatData(selected.tier.dataGb, locale)}`}
              countryCode={selected.plan.id}
              dataGb={selected.tier.dataGb}
              days={selected.tier.days}
            />
            <div className="mt-6">
              <DownloadApk />
            </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
