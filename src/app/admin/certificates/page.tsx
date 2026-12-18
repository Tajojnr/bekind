// src/app/admin/certificates/page.tsx
"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { Award } from "lucide-react";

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

const COURSES = [
  "Level 1: Spoken English for Daily Life",
  "Grammar Masterclass",
  "Business English & Public Speaking",
];

const MATRIC_FORMAT = /^AJ-\d{4}-\d{3,4}$/i;

const FIELD =
  "w-full rounded-lg border aj-line bg-[var(--aj-bg)] px-3 py-2.5 text-sm transition-colors duration-200 focus:border-[var(--aj-accent)] focus:outline-none aria-[invalid=true]:border-rose-500";

type Certificate = { name: string; code: string; date: string; track: string };

// Sample data. Replace with your API/database.
const INITIAL: Certificate[] = [
  { name: "Aisha Bello", code: "AJ-CERT-2025-0982", date: "14 Oct 2025", track: "Level 1: Spoken English for Daily Life" },
  { name: "Musa Garba", code: "AJ-CERT-2025-0981", date: "12 Oct 2025", track: "Grammar Masterclass" },
  { name: "Halima Umar", code: "AJ-CERT-2025-0980", date: "10 Oct 2025", track: "Level 1: Spoken English for Daily Life" },
];

const nextCode = (list: Certificate[]) => {
  const highest = Math.max(0, ...list.map((c) => Number(c.code.split("-").pop()) || 0));
  return `AJ-CERT-${new Date().getFullYear()}-${String(highest + 1).padStart(4, "0")}`;
};

export default function AdminCertificatesPage() {
  const [certs, setCerts] = useState<Certificate[]>(INITIAL);
  const [name, setName] = useState("");
  const [matric, setMatric] = useState("");
  const [course, setCourse] = useState(COURSES[0]);
  const [error, setError] = useState("");
  const [issued, setIssued] = useState<Certificate | null>(null);
  // Mr. AJ celebrates for 2 seconds after each certificate, then settles
  const [celebrating, setCelebrating] = useState(false);
  const calmTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(calmTimer.current), []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIssued(null);

    if (!name.trim()) return setError("Enter the student's full name.");
    if (!MATRIC_FORMAT.test(matric.trim())) return setError("Matric ID looks like AJ-2025-048.");

    // TODO: call your API here, and use the code it returns instead of generating one on the client.
    const cert: Certificate = {
      name: name.trim(),
      code: nextCode(certs),
      date: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }),
      track: course,
    };
    setCerts((prev) => [cert, ...prev]);
    setIssued(cert);
    setCelebrating(true);
    clearTimeout(calmTimer.current);
    calmTimer.current = setTimeout(() => setCelebrating(false), 2000);
    setError("");
    setName("");
    setMatric("");
  };

  return (
    <div className="space-y-8">
      <style>{MASCOT_CSS}</style>
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">Certificates</h1>
        <p className="mt-1 text-sm aj-muted">Issue certificates, each with a unique verification code.</p>
      </header>

      <section className="aj-card px-5 pt-5 sm:px-8">
        <MrAjSpeaker emotion={error ? "sad" : celebrating ? "excited" : "welcome"} bubbleKey={error || issued?.code || "idle"}>
          {error ? (
            <p className="text-sm font-semibold">{error}</p>
          ) : issued ? (
            <>
              <p className="text-base font-extrabold sm:text-lg">Mubarak! Certificate issued.</p>
              <p className="mt-1 text-sm font-medium">
                <span className="font-mono font-bold">{issued.code}</span> for {issued.name}.
              </p>
            </>
          ) : (
            <>
              <p className="text-base font-extrabold sm:text-lg">Ready when you are.</p>
              <p className="mt-1 text-sm font-medium">Enter the student&apos;s details and I&apos;ll generate the certificate.</p>
            </>
          )}
        </MrAjSpeaker>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Issue form */}
        <form onSubmit={handleSubmit} noValidate className="aj-card p-6 space-y-5 lg:col-span-1 self-start">
          <h2 className="font-semibold">Issue a certificate</h2>

          <div>
            <label htmlFor="cert-name" className="mb-1.5 block text-xs aj-muted">Student name</label>
            <input
              id="cert-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="off"
              placeholder="e.g. Aisha Bello"
              className={FIELD}
              aria-invalid={Boolean(error) && !name.trim()}
              aria-describedby={error ? "cert-error" : undefined}
            />
          </div>

          <div>
            <label htmlFor="cert-matric" className="mb-1.5 block text-xs aj-muted">Student matric ID</label>
            <input
              id="cert-matric"
              value={matric}
              onChange={(e) => setMatric(e.target.value)}
              autoComplete="off"
              placeholder="e.g. AJ-2025-048"
              className={`${FIELD} font-mono`}
              aria-invalid={Boolean(error) && Boolean(name.trim()) && !MATRIC_FORMAT.test(matric.trim())}
              aria-describedby={error ? "cert-error" : undefined}
            />
          </div>

          <div>
            <label htmlFor="cert-course" className="mb-1.5 block text-xs aj-muted">Course</label>
            <select id="cert-course" value={course} onChange={(e) => setCourse(e.target.value)} className={FIELD}>
              {COURSES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>

          {error && (
            <p id="cert-error" className="text-sm text-rose-400">
              {error}
            </p>
          )}

          <button type="submit" className="aj-btn aj-btn-primary w-full">
            <Award className="h-4 w-4" aria-hidden />
            Generate certificate
          </button>
        </form>

        {/* Recently issued */}
        <section className="aj-card p-6 lg:col-span-2" aria-labelledby="recent-heading">
          <h2 id="recent-heading" className="mb-4 font-semibold">Recently issued</h2>
          <ul className="divide-y divide-[var(--aj-line)]">
            {certs.map((c) => (
              <li key={c.code} className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0">
                <div className="min-w-0">
                  <p className="truncate font-medium">{c.name}</p>
                  <p className="mt-0.5 truncate text-xs aj-muted">{c.track}</p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="font-mono text-sm aj-accent">{c.code}</p>
                  <p className="mt-0.5 text-xs aj-muted">{c.date}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}