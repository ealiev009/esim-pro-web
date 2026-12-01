"use client";

import { useState } from "react";
import { useI18n } from "@/components/language";
import { site } from "@/lib/site";

const buttonClass =
  "inline-flex min-h-12 max-w-full items-center justify-center gap-2 whitespace-normal rounded-full bg-[#10B981] px-6 py-3 text-center text-sm font-bold leading-5 text-[#08130E] shadow-[0_14px_30px_-14px_rgba(16,185,129,0.7)] transition hover:bg-[#059669] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]";

export function DownloadApk() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col items-start gap-2">
      {site.apkUrl ? (
        <a className={buttonClass} href={site.apkUrl}>
          <DownloadIcon />
          {t.hero.apk}
        </a>
      ) : (
        <button type="button" className={buttonClass} aria-expanded={open} onClick={() => setOpen((value) => !value)}>
          <DownloadIcon />
          {t.hero.apk}
        </button>
      )}
      {open ? (
        <p className="max-w-sm text-sm leading-6 text-[#94A3B8]">
          {t.hero.apkPending}{" "}
          <a className="font-semibold text-[#10B981] underline-offset-2 hover:underline" href={`mailto:${site.supportEmail}`}>
            {site.supportEmail}
          </a>
        </p>
      ) : null}
    </div>
  );
}

function DownloadIcon() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" aria-hidden="true">
      <path d="M10 3.5v8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M6.5 8.5 10 12l3.5-3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4.5 15.5h11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
