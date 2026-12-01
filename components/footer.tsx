"use client";

import Link from "next/link";
import { Logo } from "@/components/logo";
import { PaymentMarks } from "@/components/payment-marks";
import { useI18n } from "@/components/language";
import { hasWhatsappNumber, site, whatsappHref } from "@/lib/site";

export function Footer() {
  const { t } = useI18n();
  const phone = site.supportPhone.trim();
  const phoneHref = `tel:${phone.replace(/[^\d+]/g, "")}`;
  const voen = site.companyVoen.trim();

  return (
    <footer className="border-t border-[#25303D] bg-[#0F141A]">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_0.9fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-6 text-[#94A3B8]">{t.footer.blurb}</p>
          <div className="mt-6">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#94A3B8]">{t.footer.payments}</p>
            <div className="mt-3">
              <PaymentMarks label={t.footer.payments} />
            </div>
          </div>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#94A3B8]">{t.footer.product}</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link className="text-[#94A3B8] hover:text-[#10B981]" href="/#plans">{t.nav.plans}</Link></li>
            <li><Link className="text-[#94A3B8] hover:text-[#10B981]" href="/#compatibility">{t.nav.compatibility}</Link></li>
            <li><Link className="text-[#94A3B8] hover:text-[#10B981]" href="/#how">{t.nav.how}</Link></li>
            <li><Link className="text-[#94A3B8] hover:text-[#10B981]" href="/#partners">{t.nav.partners}</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#94A3B8]">{t.footer.legal}</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link className="text-[#94A3B8] hover:text-[#10B981]" href="/terms">{t.footer.terms}</Link></li>
            <li><Link className="text-[#94A3B8] hover:text-[#10B981]" href="/privacy">{t.footer.privacy}</Link></li>
            <li><Link className="text-[#94A3B8] hover:text-[#10B981]" href="/refund">{t.footer.refund}</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#94A3B8]">{t.footer.operator}</p>
          <p className="mt-3 text-sm font-semibold text-[#F8FAFC]">{site.companyName}</p>
          <p className="mt-1 text-sm text-[#94A3B8]">{site.companyPlace}</p>
          {voen ? (
            <p className="mt-2 text-sm text-[#94A3B8]">
              {t.footer.voen} {voen}
            </p>
          ) : null}
          <a className="mt-3 block text-sm font-semibold text-[#10B981]" href={`mailto:${site.supportEmail}`}>
            {site.supportEmail}
          </a>
          {phone ? (
            <a className="mt-2 block text-sm text-[#F8FAFC] hover:text-[#10B981]" href={phoneHref}>
              {t.footer.phone}: {phone}
            </a>
          ) : null}
          {hasWhatsappNumber() ? (
            <a className="mt-2 block text-sm text-[#F8FAFC] hover:text-[#10B981]" href={whatsappHref(t.partners.message)}>
              {t.footer.whatsapp}
            </a>
          ) : null}
        </div>
      </div>
      <div className="border-t border-[#25303D]">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs leading-5 text-[#94A3B8]">
          © 2026 {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}
