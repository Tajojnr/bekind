"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  getMrAjReply,
  getStarterChips,
  AjEmotion,
  AjLink,
} from "@/lib/ai/mr-aj-client-brain";
import { useLanguage } from "@/context/language-context";

interface Message {
  id: string;
  sender: "user" | "teacher";
  text: string;
  links?: AjLink[];
  chips?: string[];
}

export function MrAjAiAssistant() {
  const { language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [emotion, setEmotion] = useState<AjEmotion>("welcome");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "init",
      sender: "teacher",
      text:
        language === "ha"
          ? "Sannu! Ni ne Teacher Mustapha na Be-Kind English Academy. Yaya zan iya taimaka muku da koyon Turanci yau?"
          : "Hello! I am Teacher Mustapha from Be-Kind English Academy. How can I assist your English communication journey today?",
      chips: getStarterChips(language),
    },
  ]);

  const handleSend = (textToSend?: string) => {
    const text = (textToSend || input).trim();
    if (!text) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: "user",
      text,
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput("");
    setEmotion("thinking");

    setTimeout(() => {
      const reply = getMrAjReply(text, language);
      setEmotion(reply.emotion);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: "teacher",
          text: reply.text,
          links: reply.links,
          chips: reply.chips,
        },
      ]);
    }, 400);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-3 bg-[#0f1422] hover:bg-[#182032] border border-slate-700/80 text-white px-4 py-2.5 rounded-full shadow-2xl transition active:scale-95 group"
        >
          <span className="relative w-9 h-9 rounded-full overflow-hidden border border-slate-600 bg-slate-800 shrink-0">
            <Image
              src="/avatar/welcome.png"
              alt="Teacher Mustapha"
              fill
              className="object-cover"
            />
          </span>
          <div className="text-left pr-1">
            <div className="text-xs font-bold leading-none">Ask Teacher Mustapha</div>
            <div className="text-[10px] text-slate-400 font-medium">Be-Kind AI Tutor</div>
          </div>
        </button>
      ) : (
        <div className="w-[340px] sm:w-[380px] h-[520px] bg-[#0c101a] border border-slate-700/80 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-4 duration-200">
          <div className="bg-[#121726] border-b border-slate-800 p-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="relative w-10 h-10 rounded-full overflow-hidden border border-slate-600 bg-slate-800 shrink-0">
                <Image
                  src={`/avatar/${emotion}.png`}
                  alt="Teacher Mustapha"
                  fill
                  className="object-cover transition-all"
                />
              </span>
              <div>
                <div className="text-xs font-bold text-white">Teacher Mustapha</div>
                <div className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Online • Be-Kind AI Tutor
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-7 h-7 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 flex items-center justify-center text-sm"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 p-4 overflow-y-auto space-y-3.5 text-xs">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${
                  m.sender === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`p-3 rounded-2xl max-w-[85%] whitespace-pre-wrap leading-relaxed ${
                    m.sender === "user"
                      ? "bg-slate-200 text-slate-950 font-medium rounded-br-xs"
                      : "bg-[#161c2e] border border-slate-800 text-slate-200 rounded-bl-xs"
                  }`}
                >
                  {m.text}
                </div>

                {m.links && m.links.length > 0 && (
                  <div className="mt-2 flex flex-col gap-1 w-full">
                    {m.links.map((link: AjLink, idx: number) => (
                      <Link
                        key={idx}
                        href={link.href}
                        className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-slate-200 font-semibold text-[11px] transition text-center"
                      >
                        {link.label} →
                      </Link>
                    ))}
                  </div>
                )}

                {m.chips && m.chips.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {m.chips.map((c: string, idx: number) => (
                      <button
                        key={idx}
                        onClick={() => handleSend(c)}
                        className="px-2.5 py-1 rounded-full bg-[#1b2238] border border-slate-700 text-[10px] text-slate-300 hover:text-white hover:border-slate-500 transition"
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="p-3 bg-[#121726] border-t border-slate-800 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ask Teacher Mustapha in English or Hausa..."
              className="flex-1 bg-[#090d16] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-slate-400"
            />
            <button
              onClick={() => handleSend()}
              className="px-3.5 py-2 rounded-xl bg-slate-200 hover:bg-white text-slate-950 font-bold text-xs transition active:scale-95"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
