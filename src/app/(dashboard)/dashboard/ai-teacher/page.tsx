// src/app/dashboard/ai-teacher/page.tsx  (use your existing path)
"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Send, RotateCcw } from "lucide-react";
import FormattedChatMessage from "@/components/shared/formatted-chat-message";

type Pose = "welcome" | "thinking" | "excited";

const POSES: Record<Pose, string> = {
  welcome: "/avatar/welcome.png",
  thinking: "/avatar/thinking.png",
  excited: "/avatar/excited.png",
};

const MOTION: Record<Pose, string> = {
  welcome: "ajt-float",
  thinking: "ajt-sway",
  excited: "ajt-bounce",
};

const THINKING_MS = 2000;
const EXCITED_MS = 2000;

const CHIPS = [
  "Yaya ake gaisawa da safe a ofis?",
  "How to introduce myself in a job interview",
  "What is the difference between 'See', 'Look', and 'Watch'?",
];

type Message = { sender: "aj" | "user"; text: string; time: string };

const INTRO: Message = {
  sender: "aj",
  text: "Barka da zuwa! I am **Mr. Ahmad Jamilu (Mr. AJ)**, your personal AI English mentor.\n\nKuna iya rubuta min ko magana a yaren Hausa ko Turanci. For example, try saying: *\"How do I ask for a discount in English?\"* or *\"Yaya ake cewa 'zan je kasuwa' a Turanci?\"*",
  time: "Just now",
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

export default function StudentAiTeacherPage() {
  const [messages, setMessages] = useState<Message[]>([INTRO]);
  const [input, setInput] = useState("");
  const [pose, setPose] = useState<Pose>("welcome");
  const [isThinking, setIsThinking] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const replyTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const calmTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(
    () => () => {
      clearTimeout(replyTimer.current);
      clearTimeout(calmTimer.current);
    },
    []
  );

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end", behavior: "smooth" });
  }, [messages, isThinking]);

  const handleSend = () => {
    const userText = input.trim();
    if (!userText || isThinking) return;

    setInput("");
    setMessages((prev) => [...prev, { sender: "user", text: userText, time: "Just now" }]);
    clearTimeout(calmTimer.current);
    setPose("thinking");
    setIsThinking(true);

    replyTimer.current = setTimeout(() => {
      let aiResponse = "";
      const lower = userText.toLowerCase();

      if (lower.includes("kasuwa") || lower.includes("market")) {
        aiResponse =
          "To say *'Zan je kasuwa'* naturally in English, you say:\n\n**\"I am going to the market.\"**\n\nIf you are leaving right now, you can also say: **\"I'm heading to the market now.\"**\n\nKa gwada maimaita wannan jimlar da karfi!";
      } else if (lower.includes("discount") || lower.includes("sauki") || lower.includes("ragi")) {
        aiResponse =
          "When asking for a discount politely, say:\n\n**\"Could you give me a discount on this?\"** or **\"Is this your best price?\"**\n\nAvoid saying *'reduce it'* because that can sound demanding. 'Could you give me a discount?' sounds very polite and respectful.";
      } else {
        aiResponse = `Masha Allah! That is a very good question.\n\nIn natural everyday English conversation, we say: **"${userText}"** with clear stress on the key nouns.\n\nKina son mu sake yin wata misalin daban?`;
      }

      setMessages((prev) => [...prev, { sender: "aj", text: aiResponse, time: "Just now" }]);
      setIsThinking(false);
      setPose("excited");
      // Celebrate for 2 seconds, then settle
      calmTimer.current = setTimeout(() => setPose("welcome"), EXCITED_MS);
    }, THINKING_MS);
  };

  const handleReset = () => {
    clearTimeout(replyTimer.current);
    clearTimeout(calmTimer.current);
    setIsThinking(false);
    setInput("");
    setMessages([{ sender: "aj", text: "Sake farawa! Me kake son mu koya a yanzu?", time: "Just now" }]);
    setPose("welcome");
  };

  const status =
    pose === "thinking"
      ? null
      : pose === "excited"
      ? "Masha'Allah! Ka karanta amsata a sama, sannan ka tambayi wata. Read my answer above, then ask me another!"
      : "Rubuta tambaya ko ka danna ɗaya daga cikin shawarwarin. Type a question or tap a suggestion!";

  return (
    <div className="flex h-[calc(100dvh-120px)] flex-col overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/90 shadow-2xl">
      <style>{`
        @keyframes ajt-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
        @keyframes ajt-sway{0%,100%{transform:rotate(-2.5deg)}50%{transform:rotate(2.5deg) translateY(-3px)}}
        @keyframes ajt-bounce{0%{transform:translateY(0) scale(1)}20%{transform:translateY(-18px) scale(1.06)}40%{transform:translateY(0) scale(1)}60%{transform:translateY(-9px) scale(1.03)}80%{transform:translateY(0)}100%{transform:translateY(-3px)}}
        @keyframes ajt-glow{0%,100%{opacity:.5;transform:scale(1)}50%{opacity:.9;transform:scale(1.15)}}
        @keyframes ajt-pop{0%{opacity:0;transform:scale(.94) translateY(6px)}100%{opacity:1;transform:scale(1) translateY(0)}}
        .ajt-float{animation:ajt-float 3.2s ease-in-out infinite}
        .ajt-sway{animation:ajt-sway 1.4s ease-in-out infinite}
        .ajt-bounce{animation:ajt-bounce 1s ease-out both}
        .ajt-glow{animation:ajt-glow 3.2s ease-in-out infinite}
        .ajt-pop{animation:ajt-pop .3s ease-out both}
        .no-scrollbar::-webkit-scrollbar{display:none}
        .no-scrollbar{-ms-overflow-style:none;scrollbar-width:none}
        @media (prefers-reduced-motion: reduce){.ajt-float,.ajt-sway,.ajt-bounce,.ajt-glow,.ajt-pop{animation:none}}
      `}</style>

      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950 p-4 lg:p-5">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base font-bold text-white">Mr. AJ AI Bilingual Teacher</h2>
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400" aria-hidden />
          </div>
          <p className="text-xs text-amber-400/90">Hausa ⇄ English Instant Conversational Practice</p>
        </div>

        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/80 px-3.5 py-2 text-xs text-slate-400 transition hover:text-white"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden />
          <span className="hidden sm:inline">Reset Chat</span>
          <span className="sr-only sm:hidden">Reset Chat</span>
        </button>
      </div>

      {/* Messages */}
      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto bg-slate-950/40 p-4 sm:p-6">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`flex max-w-2xl gap-3 ${m.sender === "user" ? "ml-auto flex-row-reverse" : ""}`}
          >
            {m.sender === "aj" && (
              <span
                aria-hidden
                className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-400/15 text-[10px] font-extrabold text-amber-300"
              >
                AJ
              </span>
            )}
            <div
              className={`rounded-2xl p-4 text-sm leading-relaxed ${
                m.sender === "user"
                  ? "rounded-tr-none bg-amber-400 font-semibold text-slate-950 shadow-lg"
                  : "rounded-tl-none border border-slate-800 bg-slate-900 text-slate-200 shadow-md"
              }`}
            >
              {m.sender === "aj" ? <FormattedChatMessage content={m.text} /> : <p>{m.text}</p>}
              <div className={`mt-1 text-[10px] ${m.sender === "user" ? "text-slate-800" : "text-slate-500"}`}>
                {m.time}
              </div>
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      {/* Stage: big borderless Mr. AJ standing on the input area, bubble beside him */}
      <div className="flex items-end gap-2 border-t border-slate-800/80 bg-slate-950/90 px-4 pt-2 sm:gap-4">
        <div className="relative h-32 w-24 shrink-0 sm:h-40 sm:w-32">
          <div
            aria-hidden
            className="ajt-glow pointer-events-none absolute bottom-2 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full bg-amber-500/30 blur-2xl"
          />
          <MrAj pose={pose} />
        </div>

        <div className="relative mb-4 min-w-0 flex-1" aria-live="polite" aria-atomic="true">
          <div
            key={pose}
            className="ajt-pop relative rounded-2xl rounded-bl-md bg-amber-50 px-4 py-3 text-xs font-bold leading-relaxed text-slate-900 shadow-xl shadow-amber-500/10 sm:text-sm"
          >
            {status === null ? (
              <span className="inline-flex items-center gap-2">
                Mr. AJ yana nazari… Mr. AJ is thinking
                <span className="inline-flex gap-1" aria-hidden>
                  {[0, 1, 2].map((d) => (
                    <span
                      key={d}
                      className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-600 motion-reduce:animate-none"
                      style={{ animationDelay: `${d * 250}ms` }}
                    />
                  ))}
                </span>
              </span>
            ) : (
              status
            )}
            <span
              aria-hidden
              className="absolute -left-[7px] bottom-4 h-3.5 w-3.5 rotate-45 rounded-sm bg-amber-50"
            />
          </div>
        </div>
      </div>

      {/* Quick Prompt Chips */}
      <div className="no-scrollbar flex items-center gap-2 overflow-x-auto bg-slate-950/90 px-5 py-2.5 text-xs">
        <span className="whitespace-nowrap font-semibold text-slate-500">Try asking:</span>
        {CHIPS.map((chip) => (
          <button
            key={chip}
            onClick={() => {
              setInput(chip);
              inputRef.current?.focus();
            }}
            className="whitespace-nowrap rounded-full border border-slate-800 bg-slate-900 px-3 py-1 text-slate-300 transition hover:border-amber-400/50 hover:bg-slate-800"
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="flex items-center gap-3 border-t border-slate-800 bg-slate-950 p-4">
        <label htmlFor="ai-teacher-input" className="sr-only">
          Rubuta tambayarka
        </label>
        <input
          id="ai-teacher-input"
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Rubuta tambayarka anan (Hausa ko Turanci)..."
          className="flex-1 rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 text-base text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none sm:text-sm"
        />
        <button
          onClick={handleSend}
          disabled={isThinking || !input.trim()}
          aria-label="Send message"
          className="rounded-xl bg-amber-400 p-3 font-bold text-slate-950 shadow-lg shadow-amber-500/20 transition hover:bg-amber-300 disabled:opacity-40 disabled:hover:bg-amber-400"
        >
          <Send className="h-5 w-5" aria-hidden />
        </button>
      </div>
    </div>
  );
}