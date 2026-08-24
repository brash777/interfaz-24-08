"use client";
import { useState } from "react";
import Link from "next/link";

const pages = [
  { href: "/",         label: "Sala",     color: "#a8956a" },
  { href: "/arcade",   label: "Arcade",   color: "#e84393" },
  { href: "/f1",       label: "F1",       color: "#c0392b" },
  { href: "/cosmos",   label: "Cosmos",   color: "#6c5ce7" },
  { href: "/tech",     label: "Tech",     color: "#0984e3" },
];

export default function BgSwitcher() {
  const [open, setOpen] = useState(false);
  return (
    <div className="absolute top-5 right-5 z-50 flex flex-col items-end gap-2">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-10 h-10 rounded-full overflow-hidden border-2 border-white/40 hover:border-white/70 transition-all"
        style={{ background: "rgba(255,255,255,0.18)", backdropFilter: "blur(16px)" }}
        aria-label="Cambiar fondo"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="white" className="w-5 h-5 m-auto">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3 20.25h18M9.75 9.75a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
        </svg>
      </button>
      {open && (
        <div
          className="flex flex-col gap-1 rounded-2xl p-2"
          style={{ background: "rgba(20,20,30,0.7)", backdropFilter: "blur(24px)", border: "1px solid rgba(255,255,255,0.15)" }}
        >
          {pages.map(p => (
            <Link
              key={p.href}
              href={p.href}
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-xl text-white text-xs font-medium hover:bg-white/15 transition-colors"
            >
              <span className="w-3 h-3 rounded-full" style={{ background: p.color }} />
              {p.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
