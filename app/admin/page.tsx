"use client";

import { useEffect, useMemo, useState } from "react";

const API_URL = (process.env.NEXT_PUBLIC_API_URL || "https://esimpro-api.onrender.com").replace(/\/$/, "");
const SECRET_KEY = "esimpro-admin-secret";

type CardStatus = "not_installed" | "active" | "used";

type AdminOrder = {
  orderNo: string;
  iccid: string | null;
  userId: string | null;
  country: string;
  packageName: string;
  retailPriceUsd: number;
  wholesaleCostUsd: number;
  profitUsd: number;
  status: CardStatus;
  totalVolumeMb: number;
  usedVolumeMb: number;
  createdAt: string;
};

type AdminUser = {
  userId: string;
  createdAt: string | null;
  totalDepositedUsd: number;
  totalSpentUsd: number;
  currentBalanceUsd: number;
  esimsCount: number;
};

type AdminStats = {
  markupPercent?: number;
  markupRate?: number;
  markupMultiplier?: number;
  totalRevenueUsd: number;
  totalCostUsd: number;
  netProfitUsd: number;
  totalUserTopupsUsd: number;
  totalUserWalletBalancesUsd: number;
  esimAccessMasterBalance: number | null;
  totalUsersCount: number;
  totalEsimsSold: number;
  activeEsimsCount: number;
  users: AdminUser[];
  orders: AdminOrder[];
  cardTopups?: CardTopup[];
};

type CardTopup = {
  id: string;
  userId: string;
  amountUsd: number;
  source: string;
  createdAt: string;
};

const statusLabel: Record<CardStatus, string> = {
  not_installed: "Не установлена",
  active: "Активна",
  used: "Использована",
};

const statusClass: Record<CardStatus, string> = {
  not_installed: "bg-[#1E2732] text-[#94A3B8]",
  active: "bg-[rgba(16,185,129,0.14)] text-[#10B981]",
  used: "bg-[rgba(245,158,11,0.14)] text-[#F59E0B]",
};

function money(value: number | null | undefined) {
  if (value == null || Number.isNaN(value)) return "—";
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

function gb(mb: number) {
  return (Number(mb || 0) / 1024).toLocaleString("ru-RU", { maximumFractionDigits: 2 });
}

function when(value: string | null) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("ru-RU", { dateStyle: "medium", timeStyle: "short" }).format(date);
}

function dayKey(value: string | null) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value.slice(0, 10);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function isStats(value: unknown): value is AdminStats {
  if (!value || typeof value !== "object") return false;
  const data = value as AdminStats;
  return typeof data.totalRevenueUsd === "number" && Array.isArray(data.orders) && Array.isArray(data.users);
}

function readSecret() {
  if (typeof window === "undefined") return "";
  return sessionStorage.getItem(SECRET_KEY) || localStorage.getItem(SECRET_KEY) || "";
}

function storeSecret(secret: string) {
  sessionStorage.setItem(SECRET_KEY, secret);
  localStorage.setItem(SECRET_KEY, secret);
}

function clearSecret() {
  sessionStorage.removeItem(SECRET_KEY);
  localStorage.removeItem(SECRET_KEY);
}

async function adminFetch(secret: string, path: string, init?: RequestInit) {
  const response = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      "x-admin-secret": secret,
      ...(init?.headers || {}),
    },
  });
  const payload = await response.json().catch(() => ({}));
  if (response.status === 401) {
    const error = new Error("Неверный ключ администратора");
    error.name = "Unauthorized";
    throw error;
  }
  if (!response.ok) {
    throw new Error(typeof payload.error === "string" ? payload.error : "Сервер не ответил");
  }
  return payload;
}

export default function AdminPage() {
  const [secret, setSecret] = useState("");
  const [draft, setDraft] = useState("");
  const [ready, setReady] = useState(false);
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState<"orders" | "users" | "cards">("orders");
  const [query, setQuery] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [topupUser, setTopupUser] = useState<AdminUser | null>(null);
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [topupError, setTopupError] = useState("");
  const [saving, setSaving] = useState(false);

  async function load(nextSecret: string) {
    setLoading(true);
    setError("");
    try {
      const payload = await adminFetch(nextSecret, "/api/admin/stats");
      if (!isStats(payload)) {
        throw new Error("Сервер ещё не обновил админ-API. Дождитесь деплоя на Render.");
      }
      setStats(payload);
      setSecret(nextSecret);
      storeSecret(nextSecret);
    } catch (caught) {
      const message = caught instanceof Error ? caught.message : "Не удалось загрузить данные";
      if (caught instanceof Error && caught.name === "Unauthorized") {
        clearSecret();
        setSecret("");
        setStats(null);
      }
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const saved = readSecret();
    setReady(true);
    if (saved) void load(saved);
  }, []);

  const margin = stats && stats.totalRevenueUsd > 0
    ? (stats.netProfitUsd / stats.totalRevenueUsd) * 100
    : 0;

  const orders = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return (stats?.orders || []).filter((order) => {
      const day = dayKey(order.createdAt);
      if (from && day < from) return false;
      if (to && day > to) return false;
      if (!needle) return true;
      return [order.orderNo, order.userId, order.country, order.packageName, order.iccid]
        .join(" ")
        .toLowerCase()
        .includes(needle);
    });
  }, [stats, query, from, to]);

  const users = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return (stats?.users || []).filter((user) => {
      const day = dayKey(user.createdAt);
      if (from && day < from) return false;
      if (to && day > to) return false;
      if (!needle) return true;
      return user.userId.toLowerCase().includes(needle);
    });
  }, [stats, query, from, to]);

  const cardTopups = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return (stats?.cardTopups || []).filter((item) => {
      const day = dayKey(item.createdAt);
      if (from && day < from) return false;
      if (to && day > to) return false;
      if (!needle) return true;
      return item.userId.toLowerCase().includes(needle);
    });
  }, [stats, query, from, to]);

  function downloadCsv() {
    const rows = (stats?.orders || []).map((order) => [
      order.createdAt,
      order.userId || "",
      order.country,
      order.packageName,
      order.iccid || "",
      statusLabel[order.status] || order.status,
      gb(order.usedVolumeMb),
      gb(order.totalVolumeMb),
      order.retailPriceUsd.toFixed(2),
      order.wholesaleCostUsd.toFixed(2),
      order.profitUsd.toFixed(2),
    ]);
    const header = ["Дата", "User ID", "Страна", "Пакет", "ICCID", "Статус", "Использовано ГБ", "Всего ГБ", "Продажа USD", "Закупка USD", "Прибыль USD"];
    const csv = [header, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "esimpro-sales.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  async function submitTopup() {
    if (!topupUser) return;
    const amountUsd = Number(amount.replace(",", "."));
    if (!Number.isFinite(amountUsd) || amountUsd < 0.01) {
      setTopupError("Введите сумму от $0.01");
      return;
    }
    setSaving(true);
    setTopupError("");
    try {
      await adminFetch(secret, `/api/admin/users/${encodeURIComponent(topupUser.userId)}/topup`, {
        method: "POST",
        body: JSON.stringify({ amountUsd, note }),
      });
      setTopupUser(null);
      setAmount("");
      setNote("");
      await load(secret);
    } catch (caught) {
      setTopupError(caught instanceof Error ? caught.message : "Не удалось пополнить баланс");
    } finally {
      setSaving(false);
    }
  }

  if (!ready) return null;

  if (!secret || !stats) {
    return (
      <section className="grid min-h-screen place-items-center px-5 py-16">
        <form
          className="w-full max-w-md rounded-3xl border border-[#25303D] bg-[#171E26] p-8 shadow-[0_24px_60px_-36px_rgba(16,185,129,0.35)]"
          onSubmit={(event) => {
            event.preventDefault();
            void load(draft.trim());
          }}
        >
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#10B981]">ESIM PRO</p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#F8FAFC]">Панель администратора</h1>
          <p className="mt-2 text-sm leading-6 text-[#94A3B8]">Введите секретный ключ. Он хранится только в этом браузере.</p>
          <label className="mt-6 block text-sm font-semibold text-[#F8FAFC]" htmlFor="admin-secret">
            Ключ администратора
          </label>
          <input
            id="admin-secret"
            type="password"
            autoComplete="current-password"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            className="mt-2 h-12 w-full rounded-2xl border border-[#25303D] bg-[#0F141A] px-4 text-[#F8FAFC] outline-none focus:border-[#10B981] focus:ring-2 focus:ring-[#10B981]"
          />
          {error ? <p className="mt-3 text-sm text-[#F87171]">{error}</p> : null}
          <button
            type="submit"
            disabled={loading || draft.trim().length === 0}
            className="mt-5 inline-flex h-12 w-full items-center justify-center rounded-full bg-[#10B981] text-sm font-bold text-[#08130E] disabled:opacity-60"
          >
            {loading ? "Проверяем…" : "Войти"}
          </button>
        </form>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-5 py-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#10B981]">ESIM PRO</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#F8FAFC]">Финансы и eSIM</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => void load(secret)} className="h-11 rounded-full border border-[#25303D] bg-[#171E26] px-4 text-sm font-semibold text-[#F8FAFC]">
            {loading ? "Обновляем…" : "Обновить данные"}
          </button>
          <button type="button" onClick={downloadCsv} className="h-11 rounded-full bg-[#10B981] px-4 text-sm font-bold text-[#08130E]">
            Скачать отчёт (CSV)
          </button>
          <button
            type="button"
            onClick={() => {
              clearSecret();
              setSecret("");
              setStats(null);
              setDraft("");
            }}
            className="h-11 rounded-full px-4 text-sm font-semibold text-[#94A3B8]"
          >
            Выйти
          </button>
        </div>
      </div>
      {error ? <p className="mt-4 text-sm text-[#F87171]">{error}</p> : null}

      <div className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-5">
        <Kpi title="Чистая прибыль" value={money(stats.netProfitUsd)} hint={`Маржа ${margin.toFixed(1)}%${stats.markupMultiplier != null ? ` · наценка ×${stats.markupMultiplier.toFixed(2)}` : stats.markupPercent != null ? ` · наценка +${stats.markupPercent}%` : ""}`} />
        <Kpi title="Выручка / себестоимость" value={money(stats.totalRevenueUsd)} hint={`Закупка ${money(stats.totalCostUsd)}`} />
        <Kpi title="Баланс eSIM Access" value={money(stats.esimAccessMasterBalance)} hint="Живой баланс аккаунта" />
        <Kpi title="Загружено / на кошельках" value={money(stats.totalUserTopupsUsd)} hint={`Остаток ${money(stats.totalUserWalletBalancesUsd)}`} />
        <Kpi title="Продано eSIM" value={`${stats.totalEsimsSold} / ${stats.activeEsimsCount}`} hint="Всего / активных в сети" />
      </div>

      <div className="mt-6 rounded-3xl border border-[#25303D] bg-[#171E26] p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex rounded-full bg-[#1E2732] p-1">
            <TabButton active={tab === "orders"} onClick={() => setTab("orders")}>Заказы и расход трафика eSIM</TabButton>
            <TabButton active={tab === "users"} onClick={() => setTab("users")}>Клиенты и балансы</TabButton>
            <TabButton active={tab === "cards"} onClick={() => setTab("cards")}>Stripe / Card</TabButton>
          </div>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={tab === "orders" ? "Поиск: user, страна, ICCID" : "Поиск по User ID"}
            className="h-11 min-w-56 flex-1 rounded-2xl border border-[#25303D] bg-[#0F141A] px-4 text-sm text-[#F8FAFC] outline-none placeholder:text-[#94A3B8] focus:border-[#10B981]"
          />
          <input type="date" value={from} onChange={(event) => setFrom(event.target.value)} aria-label="Дата от" className="h-11 rounded-2xl border border-[#25303D] bg-[#0F141A] px-3 text-sm text-[#F8FAFC]" />
          <input type="date" value={to} onChange={(event) => setTo(event.target.value)} aria-label="Дата до" className="h-11 rounded-2xl border border-[#25303D] bg-[#0F141A] px-3 text-sm text-[#F8FAFC]" />
        </div>

        {tab === "orders" ? (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[980px] text-left text-sm">
              <thead className="text-xs uppercase tracking-wide text-[#94A3B8]">
                <tr>
                  <th className="px-3 py-2 font-semibold">Дата</th>
                  <th className="px-3 py-2 font-semibold">User ID</th>
                  <th className="px-3 py-2 font-semibold">Страна и пакет</th>
                  <th className="px-3 py-2 font-semibold">ICCID</th>
                  <th className="px-3 py-2 font-semibold">Статус</th>
                  <th className="px-3 py-2 font-semibold">Трафик</th>
                  <th className="px-3 py-2 font-semibold">Продажа</th>
                  <th className="px-3 py-2 font-semibold">Закупка</th>
                  <th className="px-3 py-2 font-semibold">Прибыль</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => {
                  const total = order.totalVolumeMb || 0;
                  const used = Math.min(order.usedVolumeMb || 0, total || order.usedVolumeMb || 0);
                  const percent = total > 0 ? Math.min(100, (used / total) * 100) : 0;
                  return (
                    <tr key={`${order.orderNo}-${order.iccid || ""}`} className="border-t border-[#25303D]">
                      <td className="px-3 py-3 text-[#94A3B8]">{when(order.createdAt)}</td>
                      <td className="px-3 py-3 font-medium text-[#F8FAFC]">{order.userId || "—"}</td>
                      <td className="px-3 py-3">
                        <p className="font-semibold text-[#F8FAFC]">{order.country}</p>
                        <p className="text-xs text-[#94A3B8]">{order.packageName}</p>
                      </td>
                      <td className="px-3 py-3 font-mono text-xs text-[#94A3B8]">{order.iccid || "—"}</td>
                      <td className="px-3 py-3">
                        <span className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold ${statusClass[order.status]}`}>
                          {statusLabel[order.status]}
                        </span>
                      </td>
                      <td className="px-3 py-3">
                        <div className="h-2 w-36 overflow-hidden rounded-full bg-[#1E2732]">
                          <div className="h-full rounded-full bg-[#10B981]" style={{ width: `${percent}%` }} />
                        </div>
                        <p className="mt-1 text-xs text-[#94A3B8]">{gb(used)} ГБ из {gb(total)} ГБ</p>
                      </td>
                      <td className="px-3 py-3">{money(order.retailPriceUsd)}</td>
                      <td className="px-3 py-3">{money(order.wholesaleCostUsd)}</td>
                      <td className={`px-3 py-3 font-semibold ${order.profitUsd >= 0 ? "text-[#10B981]" : "text-[#F87171]"}`}>{money(order.profitUsd)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {orders.length === 0 ? <p className="px-3 py-8 text-sm text-[#94A3B8]">Заказов по этому фильтру нет.</p> : null}
          </div>
        ) : null}
        {tab === "users" ? (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[860px] text-left text-sm">
              <thead className="text-xs uppercase tracking-wide text-[#94A3B8]">
                <tr>
                  <th className="px-3 py-2 font-semibold">User ID</th>
                  <th className="px-3 py-2 font-semibold">Регистрация</th>
                  <th className="px-3 py-2 font-semibold">Загружено</th>
                  <th className="px-3 py-2 font-semibold">Потрачено</th>
                  <th className="px-3 py-2 font-semibold">Баланс</th>
                  <th className="px-3 py-2 font-semibold">eSIM</th>
                  <th className="px-3 py-2 font-semibold" />
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.userId} className="border-t border-[#25303D]">
                    <td className="px-3 py-3 font-medium text-[#F8FAFC]">{user.userId}</td>
                    <td className="px-3 py-3 text-[#94A3B8]">{when(user.createdAt)}</td>
                    <td className="px-3 py-3">{money(user.totalDepositedUsd)}</td>
                    <td className="px-3 py-3">{money(user.totalSpentUsd)}</td>
                    <td className="px-3 py-3 font-semibold">{money(user.currentBalanceUsd)}</td>
                    <td className="px-3 py-3">{user.esimsCount}</td>
                    <td className="px-3 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          setTopupUser(user);
                          setAmount("");
                          setNote("");
                          setTopupError("");
                        }}
                        className="h-9 rounded-full border border-[#10B981] px-3 text-xs font-bold text-[#10B981]"
                      >
                        + Пополнить баланс
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {users.length === 0 ? <p className="px-3 py-8 text-sm text-[#94A3B8]">Клиентов по этому фильтру нет.</p> : null}
          </div>
        ) : null}
        {tab === "cards" ? (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="text-xs uppercase tracking-wide text-[#94A3B8]">
                <tr>
                  <th className="px-3 py-2 font-semibold">Дата</th>
                  <th className="px-3 py-2 font-semibold">User ID</th>
                  <th className="px-3 py-2 font-semibold">Сумма</th>
                  <th className="px-3 py-2 font-semibold">Источник</th>
                </tr>
              </thead>
              <tbody>
                {cardTopups.map((item) => (
                  <tr key={item.id} className="border-t border-[#25303D]">
                    <td className="px-3 py-3 text-[#94A3B8]">{when(item.createdAt)}</td>
                    <td className="px-3 py-3 font-medium text-[#F8FAFC]">{item.userId}</td>
                    <td className="px-3 py-3 font-semibold">{money(item.amountUsd)}</td>
                    <td className="px-3 py-3">
                      <span className="whitespace-nowrap rounded-full bg-[rgba(16,185,129,0.14)] px-2.5 py-1 text-xs font-bold text-[#10B981]">Stripe / Card</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {cardTopups.length === 0 ? <p className="px-3 py-8 text-sm text-[#94A3B8]">Карточных пополнений пока нет.</p> : null}
          </div>
        ) : null}
      </div>

      {topupUser ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4" onClick={() => setTopupUser(null)}>
          <form
            className="w-full max-w-md rounded-3xl bg-[#171E26] p-6"
            onClick={(event) => event.stopPropagation()}
            onSubmit={(event) => {
              event.preventDefault();
              void submitTopup();
            }}
          >
            <h2 className="text-xl font-extrabold text-[#F8FAFC]">Пополнить баланс</h2>
            <p className="mt-1 text-sm text-[#94A3B8]">{topupUser.userId}</p>
            <label className="mt-5 block text-sm font-semibold" htmlFor="topup-amount">Сумма, USD</label>
            <input id="topup-amount" inputMode="decimal" value={amount} onChange={(event) => setAmount(event.target.value)} className="mt-2 h-12 w-full rounded-2xl border border-[#25303D] bg-[#0F141A] px-4 text-[#F8FAFC]" />
            <label className="mt-4 block text-sm font-semibold" htmlFor="topup-note">Комментарий</label>
            <input id="topup-note" value={note} onChange={(event) => setNote(event.target.value)} className="mt-2 h-12 w-full rounded-2xl border border-[#25303D] bg-[#0F141A] px-4 text-[#F8FAFC]" />
            {topupError ? <p className="mt-3 text-sm text-[#F87171]">{topupError}</p> : null}
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setTopupUser(null)} className="h-11 rounded-full px-4 text-sm font-semibold text-[#94A3B8]">Отмена</button>
              <button type="submit" disabled={saving} className="h-11 rounded-full bg-[#10B981] px-5 text-sm font-bold text-[#08130E] disabled:opacity-60">
                {saving ? "Сохраняем…" : "Пополнить"}
              </button>
            </div>
          </form>
        </div>
      ) : null}
    </section>
  );
}

function Kpi({ title, value, hint }: { title: string; value: string; hint: string }) {
  return (
    <article className="rounded-3xl border border-[#25303D] bg-[#171E26] p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-[#94A3B8]">{title}</p>
      <p className="mt-2 text-2xl font-extrabold tracking-tight text-[#F8FAFC]">{value}</p>
      <p className="mt-1 text-sm text-[#94A3B8]">{hint}</p>
    </article>
  );
}

function TabButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-4 py-2 text-sm font-semibold ${active ? "bg-[#10B981] text-[#08130E]" : "text-[#94A3B8]"}`}
    >
      {children}
    </button>
  );
}
