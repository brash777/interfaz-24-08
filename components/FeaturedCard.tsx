"use client";
import Image from "next/image";

interface FeaturedCardProps {
  tag: string;
  tagColor: string;
  title: string;
  subtitle: string;
  appIcon: string;
  appName: string;
  appDesc: string;
  bg: string;
  image: string;
}

export default function FeaturedCard({
  tag, tagColor, title, subtitle,
  appIcon, appName, appDesc, bg, image,
}: FeaturedCardProps) {
  return (
    <div
      className="relative flex-shrink-0 w-[170px] h-[240px] rounded-3xl overflow-hidden cursor-pointer group"
      style={{ background: bg }}
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <Image src={image} alt={title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-between p-3 z-10">
        <div>
          <span
            className="text-[9px] font-bold uppercase tracking-widest px-2 py-[3px] rounded-full"
            style={{ color: tagColor, background: "rgba(255,255,255,0.18)", backdropFilter: "blur(8px)" }}
          >
            {tag}
          </span>
          <p className="text-white text-[13px] font-bold leading-tight mt-2">{title}</p>
          <p className="text-white/70 text-[10px] mt-1">{subtitle}</p>
        </div>

        {/* App row */}
        <div
          className="flex items-center gap-2 px-2 py-[6px] rounded-2xl"
          style={{ background: "rgba(0,0,0,0.35)", backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,0.12)" }}
        >
          <div className="w-7 h-7 rounded-xl overflow-hidden flex-shrink-0">
            <Image src={appIcon} alt={appName} width={28} height={28} className="object-cover" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-[9px] font-semibold truncate">{appName}</p>
            <p className="text-white/60 text-[8px] truncate">{appDesc}</p>
          </div>
          <button className="btn-glass text-white text-[9px] font-bold px-2 py-[3px] rounded-full flex-shrink-0">
            GET
          </button>
        </div>
      </div>
    </div>
  );
}
