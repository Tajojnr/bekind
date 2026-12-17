// src/app/admin/finance/page.tsx
"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { Check, Download, Search, TrendingUp, X } from "lucide-react";

// ─── Mr. AJ mascot: frameless poses and a cream speech bubble, self-contained in this file ───
type Pose = "welcome" | "neutral" | "thinking" | "excited" | "sad";

const POSES: Record<Pose, string> = {
  welcome: "/avatar/welcome.png",
  neutral: "/avatar/neutral.png",
  thinking: "/avatar/thinking.png",
  excited: "/avatar/excited.png",
  sad: "/avatar/sad.png",
};

// Excited bounces, every other pose floats gently
const MOTION: Record<Pose, string> = {
  welcome: "ajg-float",
  neutral: "ajg-float",
  thinking: "ajg-float",
  excited: "ajg-bounce",
  sad: "ajg-float",
};

const MASCOT_CSS = `
@keyframes ajg-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
@keyframes ajg-bounce{0%{transform:translateY(0) scale(1)}20%{transform:translateY(-18px) scale(1.06)}40%{transform:translateY(0) scale(1)}60%{transform:translateY(-9px) scale(1.03)}80%{transform:translateY(0)}100%{transform:translateY(-3px)}}
@keyframes ajg-glow{0%,100%{opacity:.5;transform:scale(1)}50%{opacity:.9;transform:scale(1.15)}}
@keyframes ajg-pop{0%{opacity:0;transform:scale(.94) translateY(8px)}100%{opacity:1;transform:scale(1) translateY(0)}}
.ajg-float{animation:ajg-float 3.2s ease-in-out infinite}
.ajg-bounce{animation:ajg-bounce 1s ease-out both}
.ajg-glow{animation:ajg-glow 3.2s ease-in-out infinite}
.ajg-pop{animation:ajg-pop .4s ease-out both}
@media (prefers-reduced-motion: reduce){.ajg-float,.ajg-bounce,.ajg-glow,.ajg-pop{animation:none}}
`;

interface Props {
  emotion: Pose;
  /** Bubble content. Style your own text, the bubble only supplies the shape and colour. */
  children: ReactNode;
  /** "thought" swaps the speech tail for trailing circles (used while thinking) */
  variant?: "speech" | "thought";
  /** Change this to replay the bubble's pop-in when the message changes */
  bubbleKey?: string | number;
  /** Smaller avatar, for tight spaces like the chat window */
  compact?: boolean;
  className?: string;
}

/**
 * Mr. AJ with no frame, standing on the bottom edge of whatever contains him,
 * with a cream speech bubble. Poses cross-fade, and a missing pose file falls
 * back to the welcome pose. Works best with transparent PNGs.
 */
function MrAjSpeaker({
  emotion,
  children,
  variant = "speech",
  bubbleKey,
  compact = false,
  className = "",
}: Props) {
  const [missing, setMissing] = useState<Pose[]>([]);
  const shown: Pose = missing.includes(emotion) ? "welcome" : emotion;
  const size = compact ? "h-28 w-24 sm:h-32 sm:w-28" : "h-36 w-28 sm:h-44 sm:w-36";

  return (
    <div className={`flex items-end gap-3 sm:gap-5 ${className}`}>
      <div className={`relative -mb-px shrink-0 ${size}`}>
        <span
          aria-hidden
          className="ajg-glow pointer-events-none absolute bottom-2 left-1/2 h-20 w-20 -translate-x-1/2 rounded-full bg-amber-500/30 blur-3xl"
        />
        <div className={`relative h-full w-full ${MOTION[shown]}`}>
          {(Object.keys(POSES) as Pose[]).map((pose) => (
            <Image
              key={pose}
              src={POSES[pose]}
              alt={pose === shown ? "Mr. AJ" : ""}
              fill
              sizes="144px"
              onError={() => setMissing((m) => (m.includes(pose) ? m : [...m, pose]))}
              className={`object-contain object-bottom transition-opacity duration-300 ${
                pose === shown ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="min-w-0 flex-1 pb-4 sm:pb-5" aria-live="polite" aria-atomic="true">
        <div
          key={bubbleKey}
          className="ajg-pop relative rounded-3xl rounded-bl-md bg-amber-50 px-4 py-3 text-slate-900 shadow-xl shadow-black/20 sm:px-5 sm:py-4"
        >
          {children}
          {variant === "speech" ? (
            <span aria-hidden className="absolute -left-[7px] bottom-5 h-4 w-4 rotate-45 rounded-sm bg-amber-50" />
          ) : (
            <>
              <span aria-hidden className="absolute -left-3 bottom-3 h-2.5 w-2.5 rounded-full bg-amber-50" />
              <span aria-hidden className="absolute -left-5 bottom-1 h-1.5 w-1.5 rounded-full bg-amber-50" />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Types and sample data. Replace with your API/database. ───────────────────
type LedgerStatus = "Confirmed" | "Rejected";
type Tx = {
  id: string;
  ref: string;
  date: string; // YYYY-MM-DD
  student: string;
  course: string;
  method: string;
  amount: number;
  status: LedgerStatus;
  session?: boolean; // approved or rejected on this page, this visit
};
type Pending = { id: string; ref: string; submitted: string; student: string; course: string; bank: string; amount: number };

const L1 = "Level 1: Spoken English for Daily Life";
const GM = "Grammar Masterclass";
const BE = "Business English & Public Speaking";

const MONTHLY = [
  { label: "Jun", value: 1_150_000 },
  { label: "Jul", value: 1_280_000 },
  { label: "Aug", value: 1_390_000 },
  { label: "Sep", value: 1_529_000 },
  { label: "Oct", value: 1_420_000 },
  { label: "Nov", value: 1_681_000 }, // month to date
];

const BY_COURSE: Record<string, number> = { [L1]: 4_900_000, [GM]: 2_350_000, [BE]: 1_200_000 };
const COHORT = { name: "Cohort 12", collected: 2_180_000, paid: 145 };

const PENDING_INITIAL: Pending[] = [
  { id: "P-301", ref: "TRF-88213", submitted: "2026-11-24", student: "Zainab Yusuf", course: L1, bank: "Moniepoint", amount: 15_000 },
  { id: "P-302", ref: "TRF-88190", submitted: "2026-11-23", student: "Abdullahi Lawal", course: GM, bank: "GTBank", amount: 15_000 },
  { id: "P-303", ref: "TRF-88177", submitted: "2026-11-23", student: "Hauwa Danjuma", course: L1, bank: "Access Bank", amount: 15_000 },
  { id: "P-304", ref: "TRF-88102", submitted: "2026-11-22", student: "Sadiq Bello", course: BE, bank: "Zenith Bank", amount: 15_000 },
  { id: "P-305", ref: "TRF-88059", submitted: "2026-11-21", student: "Maryam Tijjani", course: L1, bank: "Moniepoint", amount: 15_000 },
  { id: "P-306", ref: "TRF-88011", submitted: "2026-11-21", student: "Yakubu Musa", course: GM, bank: "UBA", amount: 15_000 },
];

const LEDGER_INITIAL: Tx[] = [
  { id: "TX-1048", ref: "MP-7H2K9", date: "2026-11-23", student: "Aisha Bello", course: L1, method: "Moniepoint", amount: 15_000, status: "Confirmed" },
  { id: "TX-1047", ref: "MP-7H1Q4", date: "2026-11-23", student: "Musa Garba", course: GM, method: "Moniepoint", amount: 15_000, status: "Confirmed" },
  { id: "TX-1046", ref: "TRF-87955", date: "2026-11-22", student: "Halima Umar", course: L1, method: "Bank transfer", amount: 15_000, status: "Confirmed" },
  { id: "TX-1045", ref: "TRF-87912", date: "2026-11-21", student: "Ibrahim Sani", course: BE, method: "Bank transfer", amount: 15_000, status: "Rejected" },
  { id: "TX-1044", ref: "MP-7G9X2", date: "2026-11-20", student: "Fatima Aliyu", course: L1, method: "Moniepoint", amount: 15_000, status: "Confirmed" },
  { id: "TX-1043", ref: "MP-7G8M6", date: "2026-11-19", student: "Kabiru Usman", course: GM, method: "Moniepoint", amount: 15_000, status: "Confirmed" },
  { id: "TX-1042", ref: "TRF-87801", date: "2026-11-18", student: "Rabi Ahmad", course: L1, method: "Bank transfer", amount: 15_000, status: "Confirmed" },
  { id: "TX-1041", ref: "MP-7F4D1", date: "2026-11-17", student: "Sani Abubakar", course: BE, method: "Moniepoint", amount: 15_000, status: "Confirmed" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
const naira = (n: number) => `₦${Math.round(n).toLocaleString("en-NG")}`;
const shortDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
const today = () => new Date().toISOString().slice(0, 10);

// Prefix cells that spreadsheets would treat as formulas (CSV injection)
const csvCell = (v: string | number) => {
  const text = String(v);
  const safe = typeof v === "string" && /^[=+\-@]/.test(text) ? `'${text}` : text;
  return `"${safe.replace(/"/g, '""')}"`;
};

function downloadCsv(rows: Tx[]) {
  const head = ["Date", "Reference", "Student", "Course", "Method", "Amount (NGN)", "Status"];
  const lines = [head, ...rows.map((t) => [t.date, t.ref, t.student, t.course, t.method, t.amount, t.status])]
    .map((r) => r.map(csvCell).join(","))
    .join("\r\n");
  const url = URL.createObjectURL(new Blob(["\uFEFF" + lines], { type: "text/csv;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = `aj-ledger-${today()}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

const STATUS_STYLE: Record<LedgerStatus, string> = {
  Confirmed: "border-emerald-500/40 text-emerald-300",
  Rejected: "border-rose-500/40 text-rose-300",
};

// ─── Revenue chart: plain SVG, no chart library ───────────────────────────────
function RevenueChart({ data }: { data: { label: string; value: number }[] }) {
  const W = 600, H = 230, top = 28, bottom = 30;
  const max = Math.max(...data.map((d) => d.value));
  const slot = W / data.length;
  const summary = data.map((d) => `${d.label} ${naira(d.value)}`).join(", ");

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={`Monthly revenue: ${summary}`}>
      {data.map((d, i) => {
        const h = (d.value / max) * (H - top - bottom);
        const w = slot * 0.62;
        const x = i * slot + (slot - w) / 2;
        const y = H - bottom - h;
        const current = i === data.length - 1;
        return (
          <g key={d.label} className="group">
            <rect
              x={x}
              y={y}
              width={w}
              height={h}
              rx={6}
              className={`transition-colors duration-200 ${
                current ? "fill-[var(--aj-accent)]" : "fill-[var(--aj-line-hover)] group-hover:fill-[var(--aj-accent)]"
              }`}
            />
            <text x={x + w / 2} y={y - 8} textAnchor="middle" className="fill-[var(--aj-muted)] text-[11px]">
              {(d.value / 1_000_000).toFixed(2)}M
            </text>
            <text x={x + w / 2} y={H - 10} textAnchor="middle" className="fill-[var(--aj-muted)] text-[11px]">
              {d.label}
              {current ? " (to date)" : ""}
            </text>
            <title>{`${d.label}: ${naira(d.value)}`}</title>
          </g>
        );
      })}
    </svg>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function AdminFinancePage() {
  const [pending, setPending] = useState<Pending[]>(PENDING_INITIAL);
  const [ledger, setLedger] = useState<Tx[]>(LEDGER_INITIAL);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<"All" | LedgerStatus>("All");
  const [note, setNote] = useState<{ title: string; body: string } | null>(null);

  // Mr. AJ reacts for 2 seconds, then settles
  const [pose, setPose] = useState<Pose>("excited");
  const calm = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const react = (p: Pose) => {
    clearTimeout(calm.current);
    setPose(p);
    calm.current = setTimeout(() => setPose("welcome"), 2000);
  };
  useEffect(() => {
    react("excited");
    return () => clearTimeout(calm.current);
  }, []);

  const resolve = (p: Pending, decision: LedgerStatus) => {
    // TODO: call your API. Money actions must be verified and recorded on the server.
    setPending((prev) => prev.filter((x) => x.id !== p.id));
    setLedger((prev) => [
      { id: `TX-${1049 + prev.length - LEDGER_INITIAL.length}`, ref: p.ref, date: today(), student: p.student, course: p.course, method: "Bank transfer", amount: p.amount, status: decision, session: true },
      ...prev,
    ]);
    if (decision === "Confirmed") {
      setNote({ title: "Payment confirmed!", body: `${naira(p.amount)} from ${p.student} is in the ledger.` });
      react("excited");
    } else {
      setNote({ title: "Transfer rejected.", body: `${p.student}'s proof was rejected. Remember to tell them why.` });
      react("sad");
    }
  };

  // Everything below is derived from the data above
  const added = useMemo(() => ledger.filter((t) => t.session && t.status === "Confirmed"), [ledger]);
  const addedAmount = added.reduce((s, t) => s + t.amount, 0);

  const monthly = useMemo(
    () => MONTHLY.map((m, i) => (i === MONTHLY.length - 1 ? { ...m, value: m.value + addedAmount } : m)),
    [addedAmount]
  );
  const gross = monthly.reduce((s, m) => s + m.value, 0);
  const thisMonth = monthly[monthly.length - 1].value;
  const lastMonth = monthly[monthly.length - 2].value;
  const growth = ((thisMonth - lastMonth) / lastMonth) * 100;

  const cohortCollected = COHORT.collected + addedAmount;
  const cohortPaid = COHORT.paid + added.length;
  const pendingTotal = pending.reduce((s, p) => s + p.amount, 0);

  const byCourse = useMemo(() => {
    const totals = { ...BY_COURSE };
    added.forEach((t) => (totals[t.course] = (totals[t.course] ?? 0) + t.amount));
    return Object.entries(totals).sort((a, b) => b[1] - a[1]);
  }, [added]);

  const q = query.trim().toLowerCase();
  const visible = ledger.filter(
    (t) =>
      (status === "All" || t.status === status) &&
      (!q || [t.student, t.ref, t.course, t.method].some((f) => f.toLowerCase().includes(q)))
  );

  const bubbleTitle = note ? note.title : "Your money at a glance.";
  const bubbleBody = note
    ? note.body
    : `${naira(thisMonth)} collected this month, ${growth >= 0 ? "up" : "down"} ${Math.abs(growth).toFixed(1)}% on last month. ${
        pending.length ? `${pending.length} transfer${pending.length === 1 ? " is" : "s are"} waiting for your review.` : "No transfers are waiting for review."
      }`;

  return (
    <div className="space-y-8">
      <style>{MASCOT_CSS}</style>

      <header className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Finance and tuition</h1>
          <p className="mt-1 text-sm aj-muted">Revenue, pending transfers and the payment ledger. Figures are sample data.</p>
        </div>
        <button type="button" onClick={() => downloadCsv(visible)} className="aj-btn aj-btn-ghost shrink-0 !py-2.5">
          <Download className="h-4 w-4" aria-hidden />
          Export ledger (CSV)
        </button>
      </header>

      <section className="aj-card px-5 pt-5 sm:px-8">
        <MrAjSpeaker emotion={pose} bubbleKey={bubbleTitle + bubbleBody}>
          <p className="text-base font-extrabold sm:text-lg">{bubbleTitle}</p>
          <p className="mt-1 text-sm font-medium">{bubbleBody}</p>
        </MrAjSpeaker>
      </section>

      {/* KPIs */}
      <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="aj-card p-5">
          <dt className="text-xs aj-muted">Gross revenue (6 months)</dt>
          <dd className="mt-1 text-2xl font-semibold tabular-nums">{naira(gross)}</dd>
        </div>
        <div className="aj-card p-5">
          <dt className="text-xs aj-muted">Collected this month</dt>
          <dd className="mt-1 text-2xl font-semibold tabular-nums">{naira(thisMonth)}</dd>
          <p className={`mt-1 flex items-center gap-1 text-xs font-medium ${growth >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
            <TrendingUp className={`h-3.5 w-3.5 ${growth < 0 ? "rotate-180" : ""}`} aria-hidden />
            {growth >= 0 ? "+" : ""}
            {growth.toFixed(1)}% from last month
          </p>
        </div>
        <div className="aj-card p-5">
          <dt className="text-xs aj-muted">{COHORT.name} collections</dt>
          <dd className="mt-1 text-2xl font-semibold tabular-nums aj-accent">{naira(cohortCollected)}</dd>
          <p className="mt-1 text-xs aj-muted">
            {cohortPaid} paid admissions, {naira(cohortCollected / cohortPaid)} on average
          </p>
        </div>
        <div className="aj-card p-5">
          <dt className="text-xs aj-muted">Pending bank transfers</dt>
          <dd className="mt-1 text-2xl font-semibold tabular-nums">{naira(pendingTotal)}</dd>
          <p className="mt-1 text-xs aj-muted">
            {pending.length} proof{pending.length === 1 ? "" : "s"} awaiting review
          </p>
        </div>
      </dl>

      {/* Chart + course breakdown */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <section className="aj-card p-6 lg:col-span-2" aria-labelledby="rev-heading">
          <h2 id="rev-heading" className="mb-4 font-semibold">Revenue by month</h2>
          <RevenueChart data={monthly} />
        </section>

        <section className="aj-card p-6" aria-labelledby="course-heading">
          <h2 id="course-heading" className="mb-4 font-semibold">Revenue by course</h2>
          <ul className="space-y-4">
            {byCourse.map(([name, total]) => (
              <li key={name}>
                <div className="flex items-baseline justify-between gap-3 text-sm">
                  <span className="min-w-0 truncate">{name}</span>
                  <span className="shrink-0 tabular-nums aj-muted">{((total / gross) * 100).toFixed(0)}%</span>
                </div>
                <div aria-hidden className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[var(--aj-line)]">
                  <div className="h-full rounded-full bg-[var(--aj-accent)]" style={{ width: `${(total / gross) * 100}%` }} />
                </div>
                <p className="mt-1 text-xs tabular-nums aj-muted">{naira(total)}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Review queue */}
      <section className="aj-card p-6" aria-labelledby="queue-heading">
        <h2 id="queue-heading" className="font-semibold">Transfers awaiting review</h2>
        {pending.length === 0 ? (
          <p className="mt-4 text-sm aj-muted">All caught up. New proofs of payment will appear here.</p>
        ) : (
          <ul className="mt-4 divide-y divide-[var(--aj-line)]">
            {pending.map((p) => (
              <li key={p.id} className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="font-medium">
                    {p.student} <span className="ml-2 tabular-nums aj-accent">{naira(p.amount)}</span>
                  </p>
                  <p className="mt-0.5 truncate text-xs aj-muted">
                    {p.course} · {p.bank} · <span className="font-mono">{p.ref}</span> · {shortDate(p.submitted)}
                  </p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() => resolve(p, "Rejected")}
                    aria-label={`Reject transfer from ${p.student}`}
                    className="aj-btn aj-btn-ghost !px-3.5 !py-2 !text-xs"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden />
                    Reject
                  </button>
                  <button
                    type="button"
                    onClick={() => resolve(p, "Confirmed")}
                    aria-label={`Approve transfer from ${p.student}`}
                    className="aj-btn aj-btn-primary !px-3.5 !py-2 !text-xs"
                  >
                    <Check className="h-3.5 w-3.5" aria-hidden />
                    Approve
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Ledger */}
      <section className="aj-card p-6" aria-labelledby="ledger-heading">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 id="ledger-heading" className="font-semibold">
            Ledger <span className="ml-1 text-xs font-normal aj-muted">{visible.length} shown</span>
          </h2>
          <div className="flex gap-2">
            <div className="relative flex-1 sm:w-60 sm:flex-none">
              <label htmlFor="ledger-search" className="sr-only">Search ledger</label>
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 aj-muted" aria-hidden />
              <input
                id="ledger-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search student, reference…"
                className="w-full rounded-lg border aj-line bg-[var(--aj-bg)] py-2 pl-9 pr-3 text-base transition-colors duration-200 focus:border-[var(--aj-accent)] focus:outline-none sm:text-sm"
              />
            </div>
            <label htmlFor="ledger-status" className="sr-only">Filter by status</label>
            <select
              id="ledger-status"
              value={status}
              onChange={(e) => setStatus(e.target.value as "All" | LedgerStatus)}
              className="rounded-lg border aj-line bg-[var(--aj-bg)] px-3 py-2 text-base transition-colors duration-200 focus:border-[var(--aj-accent)] focus:outline-none sm:text-sm"
            >
              <option>All</option>
              <option>Confirmed</option>
              <option>Rejected</option>
            </select>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <caption className="sr-only">Payment ledger, newest first</caption>
            <thead className="text-xs aj-muted">
              <tr>
                {["Date", "Student", "Course", "Method", "Reference", "Amount", "Status"].map((h) => (
                  <th key={h} scope="col" className={`pb-3 font-normal ${h === "Amount" ? "text-right" : ""}`}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visible.map((t) => (
                <tr key={t.id} className="border-t aj-line">
                  <td className="py-3 pr-4 whitespace-nowrap aj-muted">{shortDate(t.date)}</td>
                  <td className="py-3 pr-4 font-medium">{t.student}</td>
                  <td className="max-w-[14rem] truncate py-3 pr-4 aj-muted">{t.course}</td>
                  <td className="py-3 pr-4 aj-muted">{t.method}</td>
                  <td className="py-3 pr-4 font-mono text-xs aj-muted">{t.ref}</td>
                  <td className="py-3 pr-4 text-right tabular-nums">{naira(t.amount)}</td>
                  <td className="py-3">
                    <span className={`rounded-full border px-2.5 py-0.5 text-xs ${STATUS_STYLE[t.status]}`}>{t.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {visible.length === 0 && <p className="py-8 text-center text-sm aj-muted">No payments match your search.</p>}
        </div>
      </section>
    </div>
  );
}