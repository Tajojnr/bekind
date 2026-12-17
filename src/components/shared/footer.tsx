"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MessageCircle, Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-amber-400/40">
                <Image src="/logo.webp" alt="Mr. AJ Logo" fill className="object-cover" />
              </div>
              <div>
                <h3 className="font-bold text-white text-base leading-tight">Mr. AJ Academy</h3>
                <p className="text-[11px] text-amber-400">English Fluency Institute</p>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Babban cibiyar koyon harshen Turancin magana da rubutu a Arewacin Najeriya karkashin jagorancin Ahmad Jamilu (Mr. AJ).
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider text-amber-400">Hanyoyi (Links)</h4>
            <ul className="space-y-2 text-xs">
              <li><Link href="/quiz" className="hover:text-amber-400 transition">Gwada Matakinka (Level Quiz)</Link></li>
              <li><Link href="/dashboard" className="hover:text-amber-400 transition">Dakin Dalibai (Dashboard)</Link></li>
              <li><Link href="/admin" className="hover:text-amber-400 transition">Dakin Gudanarwa (Admin)</Link></li>
              <li><Link href="/login" className="hover:text-amber-400 transition">Shiga Shafin (Login)</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider text-amber-400">Tuntube Mu (Contact)</h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>Kano State, Nigeria</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>09035105110</span>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <a href="https://wa.me/2349035105110" target="_blank" rel="noreferrer" className="hover:text-emerald-300">
                  WhatsApp Support
                </a>
              </li>
            </ul>
          </div>

          {/* Mission Note */}
          <div className="bg-slate-900/60 p-4 rounded-2xl border border-slate-800 space-y-2">
            <h4 className="font-bold text-white text-xs">Manufar Makarantar</h4>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Bunkasa kwarewar matasan Arewa a harshen Turanci ta hanyar amfani da hanyoyin koyarwa na zamani da fasahar AI.
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-900 text-center text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Ahmad Jamilu (Mr. AJ) English Academy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;