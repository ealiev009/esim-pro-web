"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/components/language";
import { formatPrice } from "@/lib/format";
import { aznFromUsd } from "@/lib/pricing";
import { site, whatsappHref } from "@/lib/site";

const apiUrl = (process.env.NEXT_PUBLIC_API_URL || "https://esimpro-api.onrender.com").replace(/\/$/, "");

type CatalogPlan = {
  id?: string;
  dataGb?: number | null;
  validityDays?: number;
  days?: number;
  retailPrice?: number;
};

type CatalogPayload = {
  plans?: CatalogPlan[];
  destination?: { plans?: CatalogPlan[] };
  error?: string;
};

type CheckoutPayload = {
  pageUrl?: string;
  checkoutUrl?: string;
  error?: string;
  errors?: unknown;
  items?: unknown;
  data?: CheckoutPayload | null;
};

function fill(template: string, values: Record<string, string | number>) {
  return Object.entries(values).reduce((text, [key, value]) => text.replaceAll(`{${key}}`, String(value)), template);
}

function planDays(plan: CatalogPlan) {
  const days = Number(plan.validityDays ?? plan.days);
  return Number.isFinite(days) ? days : Number.NaN;
}

function planDistance(plan: CatalogPlan, dataGb: number, days: number) {
  const gb = Number(plan.dataGb);
  const validity = planDays(plan);
  if (!Number.isFinite(gb) || !Number.isFinite(validity)) return Number.POSITIVE_INFINITY;
  return Math.abs(gb - dataGb) * 2 + Math.abs(validity - days);
}

function matchingPlan(plans: CatalogPlan[], dataGb: number, days: number) {
  return plans
    .filter((plan) => plan.id && planDistance(plan, dataGb, days) <= 0.5)
    .sort((left, right) => planDistance(left, dataGb, days) - planDistance(right, dataGb, days))[0];
}

function money(value: number) {
  return Math.round(value * 100) / 100;
}

function guestId() {
  const alphabet = "abcdefghijklmnopqrstuvwxyz23456789";
  let body = "";
  for (let index = 0; index < 10; index += 1) body += alphabet[Math.floor(Math.random() * alphabet.length)];
  return `gst_${body}`;
}

function nestedPayload(payload: CheckoutPayload) {
  return payload.data && typeof payload.data === "object" ? payload.data : undefined;
}

function checkoutPage(payload: CheckoutPayload) {
  const nested = nestedPayload(payload);
  return String(payload.pageUrl || payload.checkoutUrl || nested?.pageUrl || nested?.checkoutUrl || "").trim();
}

function gatewayMessage(payload: CheckoutPayload) {
  if (typeof payload.error === "string" && payload.error.trim()) return payload.error.trim();
  const source = payload.errors ?? nestedPayload(payload)?.errors;
  const row = Array.isArray(source) ? source[0] : source;
  if (!row || typeof row !== "object") return typeof source === "string" ? source : "";
  const details = row as { errorDescription?: string; errorMessage?: string; message?: string };
  return details.errorDescription || details.errorMessage || details.message || "";
}

export function GuestCheckout({
  amountUsd,
  planName,
  countryCode,
  dataGb,
  days,
  onPrice,
}: {
  amountUsd: number;
  planName: string;
  countryCode: string;
  dataGb: number;
  days: number;
  onPrice?: (usd: number) => void;
}) {
  const { locale, t } = useI18n();
  const [email, setEmail] = useState("");
  const [createAccount, setCreateAccount] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [floorUsd, setFloorUsd] = useState(0);
  const chargeUsd = money(Math.max(amountUsd, floorUsd));
  const supportHref = whatsappHref(`${t.supportCta}: ${planName}`);

  useEffect(() => {
    onPrice?.(chargeUsd);
  }, [chargeUsd, onPrice]);

  useEffect(() => {
    let cancelled = false;
    setFloorUsd(0);
    (async () => {
      try {
        const catalogResponse = await fetch(`${apiUrl}/api/packages?country=${encodeURIComponent(countryCode)}`, {
          headers: { Accept: "application/json" },
        });
        const catalog = (await catalogResponse.json().catch(() => null)) as CatalogPayload | null;
        const listed = Array.isArray(catalog?.plans) ? catalog.plans : [];
        const nested = Array.isArray(catalog?.destination?.plans) ? catalog.destination.plans : [];
        const plans = listed.length ? listed : nested;
        const retail = Number(matchingPlan(plans, dataGb, days)?.retailPrice);
        if (!cancelled && Number.isFinite(retail) && retail > amountUsd) setFloorUsd(retail);
      } catch {
        // The price printed on the page stays the amount to charge.
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [amountUsd, countryCode, dataGb, days]);

  const pay = async () => {
    const address = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address) || address.length > 80) {
      setError(t.guest.error);
      return;
    }
    setBusy(true);
    setError("");
    setStatus("");
    try {
      const catalogResponse = await fetch(`${apiUrl}/api/packages?country=${encodeURIComponent(countryCode)}`, {
        headers: { Accept: "application/json" },
      });
      const catalog = (await catalogResponse.json().catch(() => null)) as CatalogPayload | null;
      const listed = Array.isArray(catalog?.plans) ? catalog.plans : [];
      const nested = Array.isArray(catalog?.destination?.plans) ? catalog.destination.plans : [];
      const plans = listed.length ? listed : nested;
      if (!catalogResponse.ok || !catalog) {
        const detail = catalog?.error || t.guest.error;
        setError(fill(t.guest.catalogHttp, { status: catalogResponse.status, detail }));
        return;
      }
      if (!plans.length) {
        setError(t.guest.catalogEmpty);
        return;
      }
      const match = matchingPlan(plans, dataGb, days);
      const retail = Number(match?.retailPrice);
      if (!match?.id) {
        const nearest = [...plans].sort((left, right) => planDistance(left, dataGb, days) - planDistance(right, dataGb, days))[0];
        const nearestLabel = nearest
          ? `${Number(nearest.dataGb)} / ${planDays(nearest)} · $${Number(nearest.retailPrice)}`
          : "—";
        setError(fill(t.guest.catalogMissing, { gb: dataGb, days, nearest: nearestLabel }));
        return;
      }
      if (!Number.isFinite(retail) || retail <= 0) {
        setError(fill(t.guest.catalogPrice, { gb: dataGb, days }));
        return;
      }
      const response = await fetch(`${apiUrl}/api/payments/odero/checkout`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          userId: createAccount ? address : guestId(),
          amountUsd: money(Math.max(amountUsd, retail)),
          currency: locale === "az" ? "AZN" : "USD",
          locale,
          packageId: match.id,
          countryCode,
          customerEmail: address,
          description: `ESIM PRO ${planName}`,
          saveCard: false,
        }),
      });
      if (response.status === 204) {
        setStatus(t.guest.empty);
        return;
      }
      const payload = (await response.json().catch(() => null)) as CheckoutPayload | null;
      if (!payload) {
        setError(t.guest.error);
        return;
      }
      const pageUrl = checkoutPage(payload);
      if (response.ok && pageUrl) {
        setStatus(t.guest.opening);
        window.location.assign(pageUrl);
        return;
      }
      const message = gatewayMessage(payload);
      if (!response.ok || message) {
        setError(message || t.guest.error);
        return;
      }
      if (payload.items || nestedPayload(payload)?.items) {
        setError(t.guest.error);
        return;
      }
      setStatus(t.guest.empty);
    } catch {
      setError(t.guest.error);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form
      className="mt-6 space-y-3"
      onSubmit={(event) => {
        event.preventDefault();
        void pay();
      }}
    >
      <div>
        <p className="text-sm font-bold text-[#F8FAFC]">{t.guest.title}</p>
        <p className="mt-1 text-2xl font-extrabold text-[#F59E0B]">{formatPrice(chargeUsd, locale)}</p>
        {locale === "az" ? null : (
          <p className="text-sm font-semibold text-[#F8FAFC]">
            {new Intl.NumberFormat("az-AZ", { style: "currency", currency: "AZN", minimumFractionDigits: 2 }).format(aznFromUsd(chargeUsd))}
          </p>
        )}
        <p className="mt-1 text-sm leading-6 text-[#94A3B8]">{t.guest.lead}</p>
      </div>
      <label className="block text-sm font-semibold text-[#F8FAFC]" htmlFor="guest-email">
        {t.guest.email}
        <input
          id="guest-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="mt-2 h-11 w-full rounded-2xl border border-[#25303D] bg-[#171E26] px-3 text-sm text-[#F8FAFC] outline-none focus:border-[#10B981]"
        />
      </label>
      <label className="flex items-start gap-2 text-sm leading-5 text-[#94A3B8]">
        <input
          type="checkbox"
          className="mt-1"
          checked={createAccount}
          onChange={(event) => setCreateAccount(event.target.checked)}
        />
        {t.guest.account}
      </label>
      <button
        type="submit"
        disabled={busy}
        className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[#10B981] px-4 py-2.5 text-center text-sm font-bold text-[#08130E] disabled:opacity-70"
      >
        {busy ? t.guest.paying : t.guest.pay}
      </button>
      <p className="text-sm leading-6 text-[#94A3B8]">{t.guest.currency}</p>
      {status ? <p className="text-sm leading-6 text-[#F59E0B]">{status}</p> : null}
      {error ? <p className="text-sm leading-6 text-[#F87171]">{error}</p> : null}
      <p className="text-sm leading-6 text-[#94A3B8]">{t.guest.note}</p>
      <a className="inline-flex text-sm font-semibold text-[#10B981]" href={supportHref}>
        {t.supportCta}
      </a>
      <p className="text-xs text-[#94A3B8]">{site.supportEmail}</p>
    </form>
  );
}
