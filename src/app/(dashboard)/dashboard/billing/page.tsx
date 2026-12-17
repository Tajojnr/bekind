// src/app/dashboard/billing/page.tsx  (use your existing path)
"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { CreditCard, CheckCircle2, Download, Receipt } from "lucide-react";

type Pose = "welcome" | "excited";

const POSES: Record<Pose, string> = {
  welcome: "/avatar/welcome.png",
  excited: "/avatar/excited.png",
};

const MOTION: Record<Pose, string> = {
  welcome: "ajb-float",
  excited: "ajb-bounce",
};

/** Mr. AJ with no frame. Poses cross-fade, and a missing file falls back to the welcome pose. */
function MrAj({ pose }: { pose: Pose }) {
  const [missing, setMissing] = useState<Pose[]>([]);
  const shown: Pose = missing.includes(pose) ? "welcome" : pose;

  return (
    <div key={shown} className={`relative h-full w-full ${MOTION[shown]}`}>
      {(Object.keys(POSES) as Pose[]).map((p) => (
        <Image
          key={p}
          src={POSES[p]}
          alt={p === shown ? "Mr. AJ" : ""}
          fill
          unoptimized
          sizes="(max-width: 640px) 112px, 144px"
          onError={() => setMissing((m) => (m.includes(p) ? m : [...m, p]))}
          className={`object-contain object-bottom drop-shadow-[0_10px_20px_rgba(245,158,11,0.25)] transition-opacity duration-300 ${
            p === shown ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}

export default function StudentBillingPage() {
  // Mr. AJ celebrates for 2 seconds when the page opens, then settles
  const [pose, setPose] = useState<Pose>("excited");
  useEffect(() => {
    const t = setTimeout(() => setPose("welcome"), 2000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="space-y-8">
      <style>{`
        @keyframes ajb-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
        @keyframes ajb-bounce{0%{transform:translateY(0) scale(1)}20%{transform:translateY(-18px) scale(1.06)}40%{transform:translateY(0) scale(1)}60%{transform:translateY(-9px) scale(1.03)}80%{transform:translateY(0)}100%{transform:translateY(-3px)}}
        @keyframes ajb-glow{0%,100%{opacity:.5;transform:scale(1)}50%{opacity:.9;transform:scale(1.15)}}
        @keyframes ajb-pop{0%{opacity:0;transform:scale(.94) translateY(8px)}100%{opacity:1;transform:scale(1) translateY(0)}}
        .ajb-float{animation:ajb-float 3.2s ease-in-out infinite}
        .ajb-bounce{animation:ajb-bounce 1s ease-out both}
        .ajb-glow{animation:ajb-glow 3.2s ease-in-out infinite}
        .ajb-pop{animation:ajb-pop .45s ease-out .2s both}
        @media (prefers-reduced-motion: reduce){.ajb-float,.ajb-bounce,.ajb-glow,.ajb-pop{animation:none}}
      `}</style>

      <div>
        <h1 className="text-2xl font-bold text-white">Billing & Receipts</h1>
        <p className="mt-1 text-sm text-slate-400">Duba tarihin biyan kudin makaranta da sauke rasit.</p>
      </div>

      {/* Mr. AJ confirms the payment */}
      <section className="relative overflow-hidden rounded-3xl border border-emerald-500/30 bg-gradient-to-r from-slate-900 to-slate-950 px-5 pt-5 shadow-2xl shadow-emerald-500/10 sm:px-8 sm:pt-6">
        <div className="pointer-events-none absolute -left-10 bottom-0 h-56 w-56 rounded-full bg-emerald-500/10 blur-3xl" />

        <div className="relative flex items-end gap-3 sm:gap-6">
          <div className="relative -mb-1 h-36 w-28 shrink-0 sm:h-44 sm:w-36">
            <div
              aria-hidden
              className="ajb-glow pointer-events-none absolute bottom-3 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full bg-amber-500/30 blur-3xl"
            />
            <MrAj pose={pose} />
          </div>

          <div className="min-w-0 flex-1 pb-5 sm:pb-6">
            <div className="ajb-pop relative rounded-3xl rounded-bl-md bg-amber-50 p-4 text-slate-900 shadow-2xl shadow-amber-500/10 sm:p-5">
              <span
                aria-hidden
                className="absolute -left-[7px] bottom-6 h-4 w-4 rotate-45 rounded-sm bg-amber-50"
              />
              <p className="text-base font-extrabold sm:text-lg">Alhamdulillah! An gama biyan kuɗi.</p>
              <p className="mt-1 text-xs font-semibold leading-relaxed text-slate-700 sm:text-sm">
                Your tuition is fully paid and you have no pending dues. Download your receipt below any time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tuition Summary */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
          <span className="text-xs text-slate-400">Total Tuition Paid</span>
          <p className="mt-1 text-2xl font-bold text-white">₦15,000</p>
          <span className="mt-2 flex items-center gap-1 text-xs font-medium text-emerald-400">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden />
            Full Payment Cleared
          </span>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
          <span className="text-xs text-slate-400">Outstanding Balance</span>
          <p className="mt-1 text-2xl font-bold text-emerald-400">₦0.00</p>
          <span className="mt-2 block text-xs text-slate-500">No pending dues</span>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <span className="text-xs text-slate-400">Payment Channel</span>
              <p className="mt-1 text-base font-bold text-white">Moniepoint Direct Transfer</p>
              <span className="mt-2 block text-xs text-slate-400">Ref: AJ-PAY-78219</span>
            </div>
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-400">
              <CreditCard className="h-5 w-5" aria-hidden />
            </div>
          </div>
        </div>
      </div>

      {/* Receipts Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/80">
        <div className="flex items-center gap-2 border-b border-slate-800 p-5">
          <Receipt className="h-4 w-4 text-amber-400" aria-hidden />
          <h2 className="text-base font-bold text-white">Transaction History</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm text-slate-300">
            <thead className="border-b border-slate-800 bg-slate-950/60 text-xs uppercase text-slate-400">
              <tr>
                <th className="p-4">Description</th>
                <th className="p-4">Date</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              <tr className="transition-colors hover:bg-slate-900/50">
                <td className="p-4 font-medium text-white">Cohort 12 Admission & Courseware Fee</td>
                <td className="p-4 text-slate-400">Oct 02, 2026</td>
                <td className="p-4 font-bold text-white">₦15,000</td>
                <td className="p-4">
                  <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-400">
                    Approved
                  </span>
                </td>
                <td className="p-4 text-right">
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-amber-400 hover:text-amber-300"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden />
                    Receipt (PDF)
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}