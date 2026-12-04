"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useI18n } from "@/components/language";
import { contactCopy, infoPage, type InfoKind } from "@/lib/info-pages";
import { officeAddress, site, supportTelHref } from "@/lib/site";

export function InfoPage({ kind }: { kind: InfoKind }) {
  const { locale, t } = useI18n();
  const page = infoPage(locale, kind);
  const contact = contactCopy(locale);
  const phone = site.supportPhone;

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      document.title = `${page.title} · ESIM PRO`;
    });
    return () => cancelAnimationFrame(frame);
  }, [page.title]);

  return (
    <article className="mx-auto max-w-3xl px-5 py-14">
      <Link href="/" className="text-sm font-semibold text-[#10B981] hover:underline">
        {t.legal.back}
      </Link>
      <h1 className="mt-8 text-4xl font-extrabold tracking-tight text-[#F8FAFC]">{page.title}</h1>
      <p className="mt-4 text-lg leading-8 text-[#94A3B8]">{page.lead}</p>
      <div className="mt-10 space-y-8">
        {page.sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-xl font-bold text-[#F8FAFC]">{section.title}</h2>
            <div className="mt-3 space-y-3">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-base leading-7 text-[#94A3B8]">
                  {paragraph}
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>
      {kind === "contact" ? (
        <div className="mt-10 space-y-8">
          <dl className="space-y-4 rounded-3xl border border-[#25303D] bg-[#171E26] p-5 text-sm leading-6">
            <div>
              <dt className="font-bold text-[#F8FAFC]">{contact.company}</dt>
              <dd className="text-[#94A3B8]">{site.companyName} (VÖEN: {site.companyVoen})</dd>
            </div>
            <div>
              <dt className="font-bold text-[#F8FAFC]">{contact.email}</dt>
              <dd>
                <a className="font-semibold text-[#10B981]" href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>
              </dd>
            </div>
            <div>
              <dt className="font-bold text-[#F8FAFC]">{contact.phone}</dt>
              <dd className="flex flex-wrap gap-x-4 gap-y-1 text-[#94A3B8]">
                <a className="hover:text-[#10B981]" href={supportTelHref()}>{phone}</a>
                <a className="hover:text-[#10B981]" href={site.whatsappUrl}>WhatsApp</a>
              </dd>
            </div>
            <div>
              <dt className="font-bold text-[#F8FAFC]">{contact.address}</dt>
              <dd className="text-[#94A3B8]">{officeAddress(locale)}</dd>
            </div>
            <p className="text-[#F8FAFC]">{contact.hours}</p>
          </dl>
          <ContactForm labels={contact} />
        </div>
      ) : null}
    </article>
  );
}

function ContactForm({ labels }: { labels: ReturnType<typeof contactCopy> }) {
  const [sent, setSent] = useState(false);

  return (
    <form
      className="space-y-3"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const name = String(data.get("name") || "").trim();
        const email = String(data.get("email") || "").trim();
        const message = String(data.get("message") || "").trim();
        const body = `${name}\n${email}\n\n${message}`;
        window.location.href = `mailto:${site.supportEmail}?subject=${encodeURIComponent("ESIM PRO")}&body=${encodeURIComponent(body)}`;
        setSent(true);
      }}
    >
      <label className="block text-sm font-semibold text-[#F8FAFC]">
        {labels.name}
        <input name="name" required className="mt-2 h-11 w-full rounded-2xl border border-[#25303D] bg-[#171E26] px-3 text-sm font-medium text-[#F8FAFC] outline-none focus:border-[#10B981]" />
      </label>
      <label className="block text-sm font-semibold text-[#F8FAFC]">
        {labels.email}
        <input name="email" type="email" required className="mt-2 h-11 w-full rounded-2xl border border-[#25303D] bg-[#171E26] px-3 text-sm font-medium text-[#F8FAFC] outline-none focus:border-[#10B981]" />
      </label>
      <label className="block text-sm font-semibold text-[#F8FAFC]">
        {labels.message}
        <textarea name="message" required rows={5} className="mt-2 w-full rounded-2xl border border-[#25303D] bg-[#171E26] px-3 py-3 text-sm font-medium text-[#F8FAFC] outline-none focus:border-[#10B981]" />
      </label>
      <button type="submit" className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#10B981] px-5 text-sm font-bold text-[#08130E]">
        {labels.send}
      </button>
      {sent ? <p className="text-sm leading-6 text-[#F59E0B]">{labels.sent}</p> : null}
    </form>
  );
}
