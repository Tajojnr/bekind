// src/app/dashboard/certificates/page.tsx  (use your existing path)
"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Award, Download, Share2, QrCode, ShieldCheck } from "lucide-react";

type Pose = "welcome" | "excited";

const POSES: Record<Pose, string> = {
  welcome: "/avatar/welcome.png",
  excited: "/avatar/excited.png",
};

const MOTION: Record<Pose, string> = {
  welcome: "ajk-float",
  excited: "ajk-bounce",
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

export default function StudentCertificatesPage() {
  // Mr. AJ celebrates for 2 seconds when the page opens, then settles
  const [pose, setPose] = useState<Pose>("excited");
  useEffect(() => {
    const t = setTimeout(() => setPose("welcome"), 2000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="space-y-8">
      <style>{`
        @keyframes ajk-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
        @keyframes ajk-bounce{0%{transform:translateY(0) scale(1)}20%{transform:translateY(-18px) scale(1.06)}40%{transform:translateY(0) scale(1)}60%{transform:translateY(-9px) scale(1.03)}80%{transform:translateY(0)}100%{transform:translateY(-3px)}}
        @keyframes ajk-glow{0%,100%{opacity:.5;transform:scale(1)}50%{opacity:.9;transform:scale(1.15)}}
        @keyframes ajk-pop{0%{opacity:0;transform:scale(.94) translateY(8px)}100%{opacity:1;transform:scale(1) translateY(0)}}
        .ajk-float{animation:ajk-float 3.2s ease-in-out infinite}
        .ajk-bounce{animation:ajk-bounce 1s ease-out both}
        .ajk-glow{animation:ajk-glow 3.2s ease-in-out infinite}
        .ajk-pop{animation:ajk-pop .45s ease-out .2s both}
        @media (prefers-reduced-motion: reduce){.ajk-float,.ajk-bounce,.ajk-glow,.ajk-pop{animation:none}}
      `}</style>

      {/* Title */}
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-amber-400">Official Verification</span>
        <h1 className="mt-1 text-2xl font-bold text-white">My Issued Certificates</h1>
        <p className="text-sm text-slate-400">
          Takardun shaida da aka tabbatar da lambar rajista ta musamman.
        </p>
      </div>

      {/* Mr. AJ congratulates */}
      <section className="relative overflow-hidden rounded-3xl border border-amber-500/30 bg-gradient-to-r from-slate-900 to-slate-950 px-5 pt-5 shadow-2xl shadow-amber-500/10 sm:px-8 sm:pt-6">
        <div className="pointer-events-none absolute -left-10 bottom-0 h-56 w-56 rounded-full bg-amber-500/10 blur-3xl" />

        <div className="relative flex items-end gap-3 sm:gap-6">
          <div className="relative -mb-1 h-36 w-28 shrink-0 sm:h-44 sm:w-36">
            <div
              aria-hidden
              className="ajk-glow pointer-events-none absolute bottom-3 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full bg-amber-500/30 blur-3xl"
            />
            <MrAj pose={pose} />
          </div>

          <div className="min-w-0 flex-1 pb-5 sm:pb-6">
            <div className="ajk-pop relative rounded-3xl rounded-bl-md bg-amber-50 p-4 text-slate-900 shadow-2xl shadow-amber-500/10 sm:p-5">
              <span
                aria-hidden
                className="absolute -left-[7px] bottom-6 h-4 w-4 rotate-45 rounded-sm bg-amber-50"
              />
              <p className="text-base font-extrabold sm:text-lg">Mabruk, Aisha! Kin cancanci wannan takarda.</p>
              <p className="mt-1 text-xs font-semibold leading-relaxed text-slate-700 sm:text-sm">
                You passed with Distinction. I&apos;m proud of you! Download your certificate or share it with your
                employer.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Certificate Showcase */}
      <div className="relative overflow-hidden rounded-3xl border-2 border-amber-500/40 bg-gradient-to-b from-slate-900 to-slate-950 p-6 shadow-2xl sm:p-8">
        <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full bg-amber-500/5 blur-3xl" />

        <div className="flex flex-col items-center justify-between gap-6 border-b border-slate-800 pb-8 lg:flex-row lg:gap-8">
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-amber-500/40 bg-gradient-to-br from-amber-500/25 to-amber-900/20 text-amber-300 shadow-lg shadow-amber-500/10">
              <Award className="h-8 w-8" aria-hidden />
            </div>
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
                Verified & Authentic
              </span>
              <h2 className="text-2xl font-extrabold text-white">Certificate of Spoken English Proficiency</h2>
              <p className="text-sm text-slate-400">
                Issued to: <strong className="text-amber-400">Aisha Bello</strong> (Matric: AJ-2026-048)
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-amber-300"
            >
              <Download className="h-4 w-4" aria-hidden />
              Download PDF
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm font-semibold text-slate-200 transition hover:bg-slate-700"
            >
              <Share2 className="h-4 w-4" aria-hidden />
              Share
            </button>
          </div>
        </div>

        {/* Metadata */}
        <div className="mt-8 grid grid-cols-2 gap-4 pt-2 text-xs md:grid-cols-4">
          <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4">
            <span className="text-slate-500">Serial Code</span>
            <p className="mt-1 break-all font-mono font-bold text-amber-400">AJ-CERT-2026-0982</p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4">
            <span className="text-slate-500">Issue Date</span>
            <p className="mt-1 font-semibold text-white">October 14, 2026</p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4">
            <span className="text-slate-500">Grade Score</span>
            <p className="mt-1 font-semibold text-emerald-400">Distinction (92%)</p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4">
            <span className="text-slate-500">Instructor Signatory</span>
            <p className="mt-1 font-semibold text-white">Ahmad Jamilu (Mr. AJ)</p>
          </div>
        </div>

        {/* Verification */}
        <div className="mt-4 flex items-center gap-4 rounded-xl border border-slate-800 bg-slate-950/80 p-4">
          <div
            aria-hidden
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-400"
          >
            <QrCode className="h-8 w-8" />
          </div>
          <p className="text-xs leading-relaxed text-slate-400">
            Employers can verify this certificate by scanning the QR code on the PDF or entering the serial code{" "}
            <span className="font-mono font-bold text-amber-400">AJ-CERT-2026-0982</span> with AJ Academy.
          </p>
        </div>
      </div>
    </div>
  );
}