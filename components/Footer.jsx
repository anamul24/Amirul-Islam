"use client";

import Link from "next/link";

export default function Footer() {

  return (
    <footer className="bg-[#1a1f2c] py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <Link
          href="/"
          className="flex flex-col items-center md:items-start transition-opacity hover:opacity-80"
        >
          <span className="font-serif text-2xl font-bold text-slate-100 mb-1 tracking-wider">
            AIS
          </span>
          <span className="text-xs text-slate-400 uppercase tracking-widest">
            © {new Date().getFullYear()} All Rights Reserved.
          </span>
        </Link>
        <div className="flex gap-8 text-sm text-slate-400">
          <a href="#" className="hover:text-[#A48252] transition-colors">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-[#A48252] transition-colors">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
}
