"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

interface SignOutButtonProps {
  className?: string;
  variant?: "ghost" | "danger" | "nav";
}

export function SignOutButton({ className = "", variant = "ghost" }: SignOutButtonProps) {
  const router = useRouter();

  const handleSignOut = () => {
    // In demo mode: clear any stored preferences and route back to login
    router.push("/login");
  };

  if (variant === "nav") {
    return (
      <button
        onClick={handleSignOut}
        className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-rose-400 hover:bg-rose-500/10 hover:text-rose-300 transition w-full text-left ${className}`}
      >
        <LogOut className="w-4 h-4" />
        <span>Fita (Sign Out)</span>
      </button>
    );
  }

  return (
    <button
      onClick={handleSignOut}
      className={`inline-flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-800 bg-slate-900 text-slate-400 hover:text-rose-400 hover:border-rose-500/30 transition ${className}`}
    >
      <LogOut className="w-3.5 h-3.5" />
      <span>Sign Out</span>
    </button>
  );
}

export default SignOutButton;