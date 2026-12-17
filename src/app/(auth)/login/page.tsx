// src/app/(auth)/login/page.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const handleDemoLogin = (role: "student" | "admin") => {
    if (role === "admin") {
      router.push("/admin");
    } else {
      router.push("/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 flex flex-col justify-center items-center px-4 py-12">
      <div className="w-full max-w-md bg-[#0f141f] border border-slate-800 rounded-3xl p-8 shadow-2xl text-center">
        <Link href="/" className="inline-block mb-4">
          <span className="relative w-16 h-16 rounded-full overflow-hidden inline-block shadow-lg border border-slate-700">
            <Image
              src="/logo.webp"
              alt="Be-Kind Logo"
              fill
              className="object-cover"
              priority
            />
          </span>
        </Link>

        <h1 className="text-2xl font-black text-white">Be-Kind Academy Portal</h1>
        <p className="text-xs text-slate-400 mt-1 mb-8">
          Learn • Speak • Communicate
        </p>

        <div className="space-y-3">
          <button
            onClick={() => handleDemoLogin("student")}
            className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-slate-100 via-white to-slate-200 text-slate-950 font-extrabold text-sm shadow-md hover:brightness-110 active:scale-95 transition"
          >
            Enter Student Portal (Demo) →
          </button>

          <button
            onClick={() => handleDemoLogin("admin")}
            className="w-full py-3.5 px-4 rounded-xl bg-slate-800/90 border border-slate-700 text-slate-200 font-bold text-sm hover:bg-slate-700 transition active:scale-95"
          >
            Enter Admin &amp; Admissions Desk →
          </button>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-800/80 text-xs text-slate-400">
          New student?{" "}
          <Link href="/#enroll" className="text-white font-bold hover:underline">
            Enroll for Foundation English
          </Link>
        </div>
      </div>
    </div>
  );
}