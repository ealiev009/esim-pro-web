"use client";

import Link from "next/link";
import { useState } from "react";
import { useI18n } from "@/components/language";
import { setupGuide, type DeviceId, type GuideStep } from "@/lib/setup-guide";
import { whatsappHref } from "@/lib/site";

export function SetupGuide() {
  const { locale, t } = useI18n();
  const guide = setupGuide(locale);
  const [device, setDevice] = useState<DeviceId>("iphone");

  return (
    <article className="mx-auto max-w-3xl px-5 py-14">
      <Link href="/" className="text-sm font-semibold text-[#10B981] hover:underline">
        {t.legal.back}
      </Link>
      <h1 className="mt-8 text-4xl font-extrabold tracking-tight text-[#F8FAFC]">{guide.title}</h1>
      <p className="mt-4 text-lg leading-8 text-[#94A3B8]">{guide.lead}</p>

      <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label={guide.installTitle}>
        {guide.devices.map((item) => {
          const active = item.id === device;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setDevice(item.id)}
              className={active
                ? "rounded-full bg-[#10B981] px-4 py-2 text-sm font-bold text-[#08130E]"
                : "rounded-full border border-[#25303D] px-4 py-2 text-sm font-semibold text-[#F8FAFC]"}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <section className="mt-10">
        <h2 className="text-2xl font-extrabold text-[#F8FAFC]">{guide.beforeTitle}</h2>
        <ul className="mt-4 space-y-3">
          {guide.before.map((item) => (
            <li key={item} className="rounded-2xl border border-[#25303D] bg-[#171E26] px-4 py-3 text-sm leading-6 text-[#94A3B8]">
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-extrabold text-[#F8FAFC]">{guide.installTitle}</h2>
        <p className="mt-2 text-sm leading-6 text-[#94A3B8]">{guide.installLead}</p>
        <ol className="mt-4 space-y-4">
          {guide.install[device].map((step, index) => (
            <Step key={step.title} index={index + 1} step={step} />
          ))}
        </ol>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-extrabold text-[#F8FAFC]">{guide.arrivalTitle}</h2>
        <p className="mt-2 text-sm leading-6 text-[#94A3B8]">{guide.arrivalLead}</p>
        <ol className="mt-4 space-y-4">
          {guide.arrival.map((step, index) => (
            <Step key={step.title} index={index + 1} step={step} />
          ))}
        </ol>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-extrabold text-[#F8FAFC]">{guide.fixTitle}</h2>
        <p className="mt-2 text-sm leading-6 text-[#94A3B8]">{guide.fixLead}</p>
        <ol className="mt-4 space-y-4">
          {guide.fix.map((step, index) => (
            <Step key={step.title} index={index + 1} step={step} />
          ))}
        </ol>
        <a
          className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-[#10B981] px-5 py-2.5 text-sm font-bold text-[#08130E]"
          href={whatsappHref(guide.whatsappMessage)}
        >
          {guide.whatsapp}
        </a>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-extrabold text-[#F8FAFC]">{guide.moreTitle}</h2>
        <div className="mt-4 space-y-3">
          {guide.more.map((item) => (
            <article key={item.q} className="rounded-2xl border border-[#25303D] bg-[#171E26] px-4 py-3">
              <h3 className="text-sm font-bold text-[#F8FAFC]">{item.q}</h3>
              <p className="mt-1 text-sm leading-6 text-[#94A3B8]">{item.a}</p>
            </article>
          ))}
        </div>
      </section>
    </article>
  );
}

function Step({ index, step }: { index: number; step: GuideStep }) {
  return (
    <li className="rounded-3xl border border-[#25303D] bg-[#171E26] p-5">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#10B981]">0{index}</p>
      <h3 className="mt-2 text-lg font-bold text-[#F8FAFC]">{step.title}</h3>
      <p className="mt-2 text-sm leading-6 text-[#94A3B8]">{step.text}</p>
      {step.path ? (
        <p className="mt-3 flex flex-wrap items-center gap-1.5 text-sm font-semibold text-[#F8FAFC]">
          {step.path.map((part, partIndex) => (
            <span key={part} className="inline-flex items-center gap-1.5">
              {partIndex > 0 ? <span className="text-[#94A3B8]" aria-hidden="true">›</span> : null}
              <span className="rounded-lg bg-[#0F141A] px-2 py-1">{part}</span>
            </span>
          ))}
        </p>
      ) : null}
    </li>
  );
}
