"use client";
import Image from "next/image";

interface AppRowProps {
  icon: string;
  name: string;
  desc: string;
  tag?: string;
}

export default function AppRow({ icon, name, desc, tag }: AppRowProps) {
  return (
    <div
      className="flex items-center gap-3 px-4 py-3 rounded-2xl flex-1 min-w-0"
      style={{
        background: "rgba(255,255,255,0.08)",
        backdropFilter: "blur(16px)",
        border: "1px solid rgba(255,255,255,0.14)",
        transition: "all 0.2s",
      }}
      onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.14)")}
      onMouseLeave={e => (e.currentTarget.style.background = "rgba(255,255,255,0.08)")}
    >
      <div className="w-10 h-10 rounded-2xl overflow-hidden flex-shrink-0">
        <Image src={icon} alt={name} width={40} height={40} className="object-cover" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-white text-[11px] font-semibold truncate">{name}</p>
        <p className="text-white/55 text-[9px] truncate">{desc}</p>
        {tag && <p className="text-white/35 text-[8px]">{tag}</p>}
      </div>
      <button className="btn-glass text-white text-[10px] font-bold px-3 py-1 rounded-full flex-shrink-0">
        GET
      </button>
    </div>
  );
}
