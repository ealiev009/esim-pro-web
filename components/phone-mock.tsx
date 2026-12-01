"use client";

import { Flag } from "@/components/flag";
import { useI18n } from "@/components/language";

export function PhoneMock() {
  const { t } = useI18n();

  return (
    <div className="relative mx-auto w-[280px] sm:w-[300px]">
      <div className="absolute -inset-8 -z-10 rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.22),transparent_68%)]" />
      <div className="rounded-[2.6rem] border border-[#25303D] bg-[#0F141A] p-2 shadow-[0_30px_80px_-36px_rgba(0,0,0,0.7)]">
        <div className="overflow-hidden rounded-[2.1rem] bg-[#171E26]">
          <div className="flex h-8 items-end justify-center bg-[#171E26] pb-1">
            <div className="h-4 w-24 rounded-full bg-[#0F141A]" />
          </div>
          <div className="bg-[#1E2732] px-5 pb-6 pt-3 text-[#F8FAFC]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#10B981]">ESIM PRO</p>
            <p className="mt-3 text-xs text-[#94A3B8]">{t.mock.ready}</p>
            <div className="mt-3 flex items-end justify-between">
              <div>
                <p className="text-2xl font-bold tracking-tight">{t.mock.country}</p>
                <p className="mt-1 text-sm text-[#94A3B8]">{t.mock.plan}</p>
              </div>
              <Flag id="ae" className="h-7 w-10 rounded-sm" />
            </div>
          </div>
          <div className="space-y-3 px-4 py-4">
            <div className="flex items-center justify-between rounded-2xl border border-[#25303D] bg-[#0F141A] px-3 py-3">
              <div>
                <p className="text-sm font-semibold text-[#F8FAFC]">{t.mock.next}</p>
                <p className="text-xs text-[#94A3B8]">{t.mock.nextPlan}</p>
              </div>
              <Flag id="tr" className="h-6 w-8 rounded-sm" />
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              {["5G", "eSIM", "QR"].map((item) => (
                <div key={item} className="rounded-xl bg-[#0F141A] px-2 py-2 text-[11px] font-semibold text-[#94A3B8]">
                  {item}
                </div>
              ))}
            </div>
            <div className="flex h-11 items-center justify-center rounded-full bg-[#10B981] text-sm font-bold text-[#08130E]">
              {t.mock.install}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
