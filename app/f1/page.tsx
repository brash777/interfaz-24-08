"use client";
import { useState } from "react";
import Image from "next/image";
import Sidebar from "@/components/Sidebar";
import BgSwitcher from "@/components/BgSwitcher";
import FeaturedCard from "@/components/FeaturedCard";
import AppRow from "@/components/AppRow";
import DotsNav from "@/components/DotsNav";

const featured = [
  {
    tag: "TRY NOW",
    tagColor: "#ffcdd2",
    title: "Get Behind the Wheel of an F1 Car",
    subtitle: "JigSpace · Unforgettable 3D Experience",
    appIcon: "/images/icon-f1.png",
    appName: "JigSpace",
    appDesc: "Unforgettable 3D",
    bg: "linear-gradient(135deg, #b71c1c 0%, #1a0a0a 100%)",
    image: "/images/f1.png",
  },
  {
    tag: "RACING SIM",
    tagColor: "#ffab91",
    title: "F1 Manager 2025",
    subtitle: "Build your championship team",
    appIcon: "/images/icon-f1.png",
    appName: "F1 Manager",
    appDesc: "Team Strategy",
    bg: "linear-gradient(135deg, #e53935 0%, #880e4f 100%)",
    image: "/images/f1.png",
  },
  {
    tag: "SPEED MODE",
    tagColor: "#ffe0b2",
    title: "Asphalt Legends Unite",
    subtitle: "Race at 300km/h worldwide",
    appIcon: "/images/icon-arcade.png",
    appName: "Asphalt",
    appDesc: "Street Racing",
    bg: "linear-gradient(135deg, #f57c00 0%, #bf360c 100%)",
    image: "/images/f1.png",
  },
  {
    tag: "HOT LAP",
    tagColor: "#fce4ec",
    title: "Real Racing 3D Pro",
    subtitle: "Photorealistic tracks & cars",
    appIcon: "/images/icon-cosmos.png",
    appName: "Real Racing",
    appDesc: "Pro Circuit",
    bg: "linear-gradient(135deg, #880e4f 0%, #311b92 100%)",
    image: "/images/f1.png",
  },
];

const appsRow = [
  { icon: "/images/icon-f1.png",     name: "F1 TV Pro",       desc: "Live Race Streaming", tag: "Subscription" },
  { icon: "/images/icon-arcade.png", name: "Gran Turismo AR",  desc: "Augmented Reality Racing" },
  { icon: "/images/icon-cosmos.png", name: "Pit Lane Strategy",desc: "Race Engineering Guide" },
];

export default function F1Page() {
  const [dot, setDot] = useState(0);
  return (
    <main className="relative w-screen h-screen overflow-hidden select-none">
      <div className="absolute inset-0 z-0">
        <Image src="/images/f1.png" alt="F1" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <Sidebar />
      <BgSwitcher />

      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] max-w-[90vw] rounded-[32px] overflow-hidden fade-up"
        style={{
          background: "rgba(180, 10, 10, 0.12)",
          backdropFilter: "blur(40px) saturate(180%)",
          WebkitBackdropFilter: "blur(40px) saturate(180%)",
          border: "1px solid rgba(255,60,60,0.25)",
          boxShadow: "0 20px 80px rgba(180,0,0,0.4), inset 0 1px 0 rgba(255,100,100,0.2)",
        }}
      >
        <div className="flex items-center justify-between px-6 pt-5 pb-3">
          <button className="flex items-center gap-1 text-white font-semibold text-sm hover:opacity-80 transition-opacity">
            Racing & Speed
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
          <DotsNav total={4} active={dot} onChange={setDot} />
        </div>

        <div className="flex gap-3 px-5 pb-4 overflow-x-auto no-scrollbar">
          {featured.map((card, i) => <FeaturedCard key={i} {...card} />)}
        </div>

        <div className="mx-5 h-px bg-red-500/20" />

        <div className="px-5 pt-4 pb-5">
          <button className="flex items-center gap-1 text-white font-semibold text-sm mb-3 hover:opacity-80 transition-opacity">
            Racing Apps
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
          <div className="flex gap-3">
            {appsRow.map((app, i) => <AppRow key={i} {...app} />)}
          </div>
        </div>

        <div className="pb-4 flex justify-center">
          <DotsNav total={3} active={2} onChange={() => {}} />
        </div>
      </div>
    </main>
  );
}
