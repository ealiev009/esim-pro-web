"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "@/components/logo";
import { useI18n } from "@/components/language";
import { locales, type Locale } from "@/lib/i18n";

const links = [
  { href: "/#plans", key: "plans" },
  { href: "/#compatibility", key: "compatibility" },
  { href: "/#how", key: "how" },
  { href: "/#partners", key: "partners" },
] as const;

export function Header() {
  const { locale, setLocale, t } = useI18n();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#25303D] bg-[#0F141A]/85 backdrop-blur-xl">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-[#10B981] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#08130E] focus:shadow"
      >
        {t.skip}
      </a>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Logo />
        <nav className="hidden items-center gap-7 md:flex" aria-label={t.footer.product}>
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-medium text-[#94A3B8] transition hover:text-[#F8FAFC]">
              {t.nav[link.key]}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LanguageSwitch locale={locale} label={t.langLabel} onChange={setLocale} />
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-[#25303D] text-[#F8FAFC] md:hidden"
            aria-expanded={open}
            aria-label={open ? t.closeMenu : t.openMenu}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? t.closeMenu : t.openMenu}</span>
            <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" aria-hidden="true">
              {open ? (
                <path d="M5 5l10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              ) : (
                <path d="M4 6h12M4 10h12M4 14h12" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>
      {open ? (
        <nav className="border-t border-[#25303D] bg-[#0F141A] px-5 py-3 md:hidden" aria-label={t.openMenu}>
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block rounded-xl px-2 py-3 text-sm font-medium text-[#F8FAFC]"
                  onClick={() => setOpen(false)}
                >
                  {t.nav[link.key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}

function LanguageSwitch({
  locale,
  label,
  onChange,
}: {
  locale: Locale;
  label: string;
  onChange: (locale: Locale) => void;
}) {
  return (
    <div className="flex rounded-full border border-[#25303D] bg-[#171E26] p-1" role="group" aria-label={label}>
      {locales.map((code) => {
        const active = locale === code;
        return (
          <button
            key={code}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(code)}
            className={`h-8 rounded-full px-2.5 text-xs font-bold tracking-wide transition ${
              active ? "bg-[#10B981] text-[#08130E] shadow-sm" : "text-[#94A3B8] hover:text-[#F8FAFC]"
            }`}
          >
            {code.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
