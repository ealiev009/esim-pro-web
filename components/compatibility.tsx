"use client";

import { useMemo, useState } from "react";
import { useI18n } from "@/components/language";
import { popularQueries, searchDevices, type EsimStatus } from "@/lib/devices";

const statusStyle: Record<EsimStatus, string> = {
  yes: "bg-[rgba(16,185,129,0.14)] text-[#10B981]",
  regional: "bg-[rgba(245,158,11,0.14)] text-[#F59E0B]",
  no: "bg-rose-950/50 text-rose-300",
};

export function Compatibility() {
  const { t } = useI18n();
  const [query, setQuery] = useState("");
  const results = useMemo(() => searchDevices(query), [query]);
  const labels: Record<EsimStatus, string> = {
    yes: t.compat.yes,
    regional: t.compat.regional,
    no: t.compat.no,
  };

  return (
    <section id="compatibility" className="scroll-mt-20 py-20">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.75fr)]">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#10B981]">{t.compat.kicker}</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-4xl">{t.compat.title}</h2>
          <p className="mt-3 max-w-2xl text-base leading-7 text-[#94A3B8]">{t.compat.lead}</p>
          <label className="mt-8 block text-sm font-semibold text-[#F8FAFC]" htmlFor="device-search">
            {t.compat.label}
          </label>
          <input
            id="device-search"
            type="search"
            value={query}
            placeholder={t.compat.placeholder}
            onChange={(event) => setQuery(event.target.value)}
            className="mt-2 h-14 w-full rounded-2xl border border-[#25303D] bg-[#171E26] px-4 text-base text-[#F8FAFC] shadow-sm outline-none ring-[#10B981] placeholder:text-[#94A3B8] focus:border-[#10B981] focus:ring-2"
          />
          <div className="mt-3 flex flex-wrap gap-2">
            {popularQueries.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setQuery(item)}
                className="rounded-full border border-[#25303D] bg-[#171E26] px-3 py-1.5 text-xs font-semibold text-[#94A3B8] transition hover:border-[#10B981] hover:text-[#10B981]"
              >
                {item}
              </button>
            ))}
          </div>
          <div className="mt-6" aria-live="polite">
            {query.trim().length < 2 ? (
              <p className="text-sm leading-6 text-[#94A3B8]">{t.compat.empty}</p>
            ) : results.length === 0 ? (
              <p className="rounded-2xl border border-[#25303D] bg-[#171E26] px-4 py-4 text-sm leading-6 text-[#94A3B8]">{t.compat.none}</p>
            ) : (
              <ul className="divide-y divide-[#25303D] overflow-hidden rounded-3xl border border-[#25303D]" aria-label={t.compat.results}>
                {results.map((device) => (
                  <li key={`${device.brand}-${device.name}`} className="flex items-center justify-between gap-3 bg-[#171E26] px-4 py-3.5">
                    <div>
                      <p className="text-sm font-semibold text-[#F8FAFC]">{device.name}</p>
                      <p className="text-xs text-[#94A3B8]">{device.brand}</p>
                    </div>
                    <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ${statusStyle[device.status]}`}>
                      {labels[device.status]}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        <aside className="h-fit rounded-3xl border border-[#25303D] bg-[#171E26] p-6 text-[#F8FAFC]">
          <p className="text-sm font-semibold text-[#F59E0B]">{t.compat.hintTitle}</p>
          <p className="mt-4 font-mono text-4xl font-bold tracking-tight text-[#10B981]">{t.compat.dial}</p>
          <p className="mt-4 text-sm leading-6 text-[#94A3B8]">{t.compat.hint}</p>
        </aside>
      </div>
    </section>
  );
}
