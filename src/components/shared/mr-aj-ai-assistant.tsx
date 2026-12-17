// src/components/shared/mr-aj-ai-assistant.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUp, X } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { getMrAjReply, getStarterChips, AjEmotion, AjLink } from "@/lib/ai/mr-aj-client-brain";

const AVATAR_MAP: Record<AjEmotion, string> = {
  welcome: "/avatar/welcome.png",
  neutral: "/avatar/welcome.png", // no separate neutral file, reuse welcome
  thinking: "/avatar/thinking.png",
  excited: "/avatar/excited.png",
  sad: "/avatar/sad.png",
};

// Each distinct image is rendered once and cross-faded, so poses never flicker
const POSES = ["welcome", "thinking", "excited", "sad"] as const;
type Pose = (typeof POSES)[number];

const MOTION: Record<AjEmotion, string> = {
  welcome: "ajc-float",
  neutral: "ajc-float",
  thinking: "ajc-sway",
  excited: "ajc-bounce",
  sad: "ajc-shake",
};

const THINKING_MS = 2000;

type Message = { role: "aj" | "user"; text: string; link?: AjLink };

/** Mr. AJ with no frame. Falls back to the welcome pose if a file is missing. */
function Avatar({
  emotion,
  className,
  sizes,
}: {
  emotion: AjEmotion;
  className: string;
  sizes: string;
}) {
  const [missing, setMissing] = useState<Pose[]>([]);
  const resolved: Pose = emotion === "neutral" ? "welcome" : emotion;
  const shown: Pose = missing.includes(resolved) ? "welcome" : resolved;

  return (
    <div key={emotion} className={`relative ${className} ${MOTION[emotion]}`}>
      {POSES.map((p) => (
        <Image
          key={p}
          src={AVATAR_MAP[p]}
          alt={p === shown ? "Mr. AJ" : ""}
          fill
          unoptimized
          sizes={sizes}
          onError={() => setMissing((m) => (m.includes(p) ? m : [...m, p]))}
          className={`object-contain object-bottom drop-shadow-[0_10px_20px_rgba(0,0,0,0.35)] transition-opacity duration-300 ${
            p === shown ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}

export function MrAjAiAssistant() {
  const { language } = useLanguage();
  const L = (en: string, ha: string) => (language === "ha" ? ha : en);

  const [isOpen, setIsOpen] = useState(false);
  const [emotion, setEmotion] = useState<AjEmotion>("welcome");
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  // null until the first reply, then the follow-up suggestions for that reply
  const [chips, setChips] = useState<string[] | null>(null);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const replyTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const wasOpen = useRef(false);

  // Greeting follows the current language instead of being frozen at first render
  const greeting = L(
    "Hello, I'm Mr. AJ. Ask me how fast you can become fluent, how to enroll, or anything about the courses.",
    "Sannu! Ni ne Mr. AJ. Kana da wata tambaya game da yadda za ka kware a Turanci ko koyon Hausa?"
  );

  // Mr. AJ's latest line lives in the speech bubble by his avatar.
  // Everything before it (and your own messages) scrolls above as history.
  const all: Message[] = [{ role: "aj", text: greeting }, ...messages];
  const stageText = isTyping ? null : all[all.length - 1].text;
  const history = isTyping ? all : all.slice(0, -1);
  const stageLink = isTyping ? undefined : all[all.length - 1].link;
  const activeChips = isTyping ? [] : chips ?? getStarterChips(language);

  useEffect(() => () => clearTimeout(replyTimer.current), []);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  // The launcher is removed while the chat is open, so focus can only return
  // to it after it has been put back on screen
  useEffect(() => {
    if (isOpen) {
      wasOpen.current = true;
    } else if (wasOpen.current) {
      triggerRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages, isTyping]);

  const close = () => setIsOpen(false);

  const toggle = () => {
    if (isOpen) return close();
    setEmotion("welcome");
    setIsOpen(true);
  };

  const send = (raw: string) => {
    const text = raw.trim();
    if (!text || isTyping) return;

    setInput("");
    setChips(null);
    setMessages((prev) => [...prev, { role: "user", text }]);
    setIsTyping(true);
    setEmotion("thinking");

    replyTimer.current = setTimeout(() => {
      const response = getMrAjReply(text, language);
      setMessages((prev) => [...prev, { role: "aj", text: response.text, link: response.link }]);
      setChips(response.suggestions);
      setEmotion(response.emotion);
      setIsTyping(false);
    }, THINKING_MS);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    send(input);
  };

  return (
    <div
      className="fixed right-4 sm:right-6 z-50 flex flex-col items-end bottom-[max(1rem,env(safe-area-inset-bottom))] sm:bottom-6"
      onKeyDown={(e) => e.key === "Escape" && isOpen && close()}
    >
      <style>{`
        @keyframes ajc-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
        @keyframes ajc-sway{0%,100%{transform:rotate(-2.5deg)}50%{transform:rotate(2.5deg) translateY(-3px)}}
        @keyframes ajc-bounce{0%{transform:translateY(0) scale(1)}20%{transform:translateY(-18px) scale(1.06)}40%{transform:translateY(0) scale(1)}60%{transform:translateY(-9px) scale(1.03)}80%{transform:translateY(0)}100%{transform:translateY(-3px)}}
        @keyframes ajc-shake{0%,100%{transform:translateX(0) rotate(0)}15%{transform:translateX(-7px) rotate(-3deg)}30%{transform:translateX(7px) rotate(3deg)}45%{transform:translateX(-5px) rotate(-2deg)}60%{transform:translateX(5px) rotate(2deg)}75%{transform:translateX(-2px)}}
        @keyframes ajc-wave{0%,60%,100%{transform:rotate(0)}66%{transform:rotate(-6deg)}72%{transform:rotate(6deg)}78%{transform:rotate(-4deg)}84%{transform:rotate(3deg)}90%{transform:rotate(0)}}
        @keyframes ajc-glow{0%,100%{opacity:.5;transform:scale(1)}50%{opacity:.9;transform:scale(1.15)}}
        @keyframes ajc-pop{0%{opacity:0;transform:scale(.92) translateY(6px)}100%{opacity:1;transform:scale(1) translateY(0)}}
        .ajc-float{animation:ajc-float 3.2s ease-in-out infinite}
        .ajc-sway{animation:ajc-sway 1.4s ease-in-out infinite}
        .ajc-bounce{animation:ajc-bounce 1s ease-out both}
        .ajc-shake{animation:ajc-shake .7s ease-in-out both}
        .ajc-wave{animation:ajc-wave 6s ease-in-out 2s infinite;transform-origin:50% 90%}
        .ajc-glow{animation:ajc-glow 3.2s ease-in-out infinite}
        .ajc-pop{animation:ajc-pop .3s ease-out both}
        @media (prefers-reduced-motion: reduce){.ajc-float,.ajc-sway,.ajc-bounce,.ajc-shake,.ajc-wave,.ajc-glow,.ajc-pop{animation:none}}
      `}</style>

      {isOpen && (
        <div
          role="dialog"
          aria-label={L("Chat with Mr. AJ", "Yi magana da Mr. AJ")}
          className="aj-panel origin-bottom-right flex w-[calc(100vw-2rem)] sm:w-[410px] h-[min(38rem,calc(100dvh-6rem))] flex-col overflow-hidden rounded-2xl border aj-line aj-surface shadow-2xl shadow-black/40"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b aj-line px-4 py-3">
            <div className="leading-tight">
              <p className="text-sm font-semibold">Adam Jeta (Mr. AJ)</p>
              <p className="text-xs aj-muted">
                {isTyping ? L("Thinking…", "Yana nazari…") : L("English & Hausa teacher", "Malamin Turanci da Hausa")}
              </p>
            </div>
            <button
              onClick={close}
              aria-label={L("Close chat", "Rufe tattaunawa")}
              className="flex h-8 w-8 items-center justify-center rounded-full aj-muted transition-colors duration-200 hover:text-[var(--aj-text)] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
          </div>

          {/* History */}
          <div className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-4 text-sm">
            {history.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <p
                  className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    m.role === "user"
                      ? "rounded-br-md bg-[var(--aj-accent)] text-[var(--aj-accent-ink)]"
                      : "rounded-bl-md border aj-line bg-[var(--aj-bg)] aj-muted"
                  }`}
                >
                  {m.text}
                </p>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          {/* Suggestions: tap to ask */}
          {activeChips.length > 0 && (
            <div key={activeChips.join("|")} className="aj-overlay flex flex-wrap gap-2 px-3 pb-1">
              {activeChips.map((c) => (
                <button
                  key={c}
                  onClick={() => send(c)}
                  className="rounded-full border aj-line px-3 py-1.5 text-xs transition-colors duration-200 hover:border-[var(--aj-accent)] hover:text-[var(--aj-accent)] cursor-pointer"
                >
                  {c}
                </button>
              ))}
            </div>
          )}

          {/* Stage: large borderless Mr. AJ standing on the input bar, speech bubble beside him */}
          <div className="flex items-end gap-2 px-3 pt-2">
            <div className="relative h-40 w-28 shrink-0 sm:h-48 sm:w-36">
              {/* soft glow behind him */}
              <div
                aria-hidden
                className="ajc-glow pointer-events-none absolute bottom-2 left-1/2 h-28 w-28 -translate-x-1/2 rounded-full bg-[var(--aj-accent)]/30 blur-2xl sm:h-32 sm:w-32"
              />
              <Avatar emotion={emotion} className="h-full w-full" sizes="(max-width: 640px) 112px, 144px" />
            </div>

            <div className="relative mb-4 min-w-0 flex-1" aria-live="polite" aria-atomic="true">
              {stageText === null ? (
                /* Thought bubble: trailing circles instead of a speech tail */
                <div className="ajc-pop origin-bottom-left rounded-2xl border border-dashed aj-line bg-[var(--aj-bg)] px-4 py-3 text-sm">
                  <span className="aj-muted">{L("Mr. AJ is thinking", "Mr. AJ yana nazari")}</span>
                  <span className="ml-1.5 inline-flex gap-1 align-middle" aria-hidden>
                    {[0, 1, 2].map((d) => (
                      <span
                        key={d}
                        className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--aj-accent)] motion-reduce:animate-none"
                        style={{ animationDelay: `${d * 250}ms` }}
                      />
                    ))}
                  </span>
                  <span aria-hidden className="absolute -left-3 bottom-3 h-2.5 w-2.5 rounded-full border aj-line bg-[var(--aj-bg)]" />
                  <span aria-hidden className="absolute -left-5 bottom-1 h-1.5 w-1.5 rounded-full border aj-line bg-[var(--aj-bg)]" />
                </div>
              ) : (
                <div
                  key={messages.length}
                  className="ajc-pop origin-bottom-left relative max-h-40 overflow-y-auto whitespace-pre-line rounded-2xl border aj-line bg-[var(--aj-bg)] px-4 py-3 text-sm leading-relaxed"
                >
                  {stageText}
                  {stageLink && (
                    <a
                      href={stageLink.href}
                      {...(stageLink.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="mt-2 block text-xs font-medium aj-accent underline-offset-2 hover:underline"
                    >
                      {stageLink.label}
                    </a>
                  )}
                  {/* Speech tail */}
                  <span
                    aria-hidden
                    className="absolute -left-1.5 bottom-4 h-3 w-3 rotate-45 border-b border-l aj-line bg-[var(--aj-bg)]"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Input */}
          <form onSubmit={handleSend} className="flex gap-2 border-t aj-line p-3">
            <label htmlFor="aj-chat-input" className="sr-only">
              {L("Your message", "Sakonka")}
            </label>
            <input
              id="aj-chat-input"
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={L("Ask about courses, fees, results…", "Yi tambaya game da karatu ko kuɗi…")}
              className="min-w-0 flex-1 rounded-full border aj-line bg-[var(--aj-bg)] px-4 py-2.5 text-base sm:text-sm placeholder:text-[var(--aj-muted)] transition-colors duration-200 focus:border-[var(--aj-accent)] focus:outline-none"
            />
            <button
              type="submit"
              disabled={isTyping || !input.trim()}
              aria-label={L("Send message", "Aika sako")}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--aj-accent)] text-[var(--aj-accent-ink)] transition-colors duration-200 hover:bg-[var(--aj-accent-hover)] disabled:opacity-40 disabled:hover:bg-[var(--aj-accent)] cursor-pointer"
            >
              <ArrowUp className="h-4 w-4" aria-hidden />
            </button>
          </form>
        </div>
      )}

      {/* Launcher: only shown while the chat is closed, so there is never a second Mr. AJ on screen */}
      {!isOpen && (
        <button
          ref={triggerRef}
          onClick={toggle}
          aria-expanded={false}
          className="group relative flex flex-col items-center cursor-pointer"
        >
          <span className="sr-only">{L("Chat with Mr. AJ", "Yi magana da Mr. AJ")}</span>

          <span className="relative block h-28 w-24 transition-transform duration-200 group-hover:-translate-y-1 sm:h-32 sm:w-28">
            <span
              aria-hidden
              className="ajc-glow pointer-events-none absolute bottom-3 left-1/2 h-20 w-20 -translate-x-1/2 rounded-full bg-[var(--aj-accent)]/35 blur-2xl"
            />
            <span className="ajc-float relative block h-full w-full">
              <span className="ajc-wave relative block h-full w-full">
                <Image
                  src={AVATAR_MAP.welcome}
                  alt=""
                  fill
                  unoptimized
                  sizes="112px"
                  className="object-contain object-bottom drop-shadow-[0_8px_16px_rgba(0,0,0,0.4)]"
                />
              </span>
            </span>
          </span>

          <span
            aria-hidden
            className="-mt-2 rounded-full border aj-line aj-surface px-3 py-1 text-xs font-semibold shadow-lg shadow-black/30 transition-colors duration-200 group-hover:border-[var(--aj-accent)]"
          >
            {L("Chat with Mr. AJ", "Yi magana da Mr. AJ")}
          </span>
        </button>
      )}
    </div>
  );
}