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
    tag: "OUR FAVORITES",
    tagColor: "#f8bbd9",
    title: "A New Way to Play Classic Games",
    subtitle: "Apple Arcade · Colorful Board Games",
    appIcon: "/images/icon-arcade.png",
    appName: "Apple Arcade",
    appDesc: "Play Classic Games",
    bg: "linear-gradient(135deg, #e91e8c 0%, #9c27b0 100%)",
    image: "/images/arcade.png",
  },
  {
    tag: "TRENDING",
    tagColor: "#fff9c4",
    title: "Chess Masters Pro",
    subtitle: "Master every opening strategy",
    appIcon: "/images/icon-arcade.png",
    appName: "Chess Masters",
    appDesc: "Strategy Board Games",
    bg: "linear-gradient(135deg, #ff7043 0%, #d84315 100%)",
    image: "/images/arcade.png",
  },
  {
    tag: "NEW ARRIVAL",
    tagColor: "#b3e5fc",
    title: "Dice & Destiny",
    subtitle: "Roll your fate with friends",
    appIcon: "/images/icon-cosmos.png",
    appName: "Dice & Destiny",
    appDesc: "Multiplayer Fun",
    bg: "linear-gradient(135deg, #0288d1 0%, #01579b 100%)",
    image: "/images/arcade.png",
  },
  {
    tag: "EDITOR'S CHOICE",
    tagColor: "#dcedc8",
    title: "Board Game Universe",
    subtitle: "100+ classic games in one app",
    appIcon: "/images/icon-f1.png",
    appName: "BoardUniverse",
    appDesc: "Classic Games Collection",
    bg: "linear-gradient(135deg, #388e3c 0%, #1b5e20 100%)",
    image: "/images/arcade.png",
  },
];

const appsRow = [
  { icon: "/images/icon-arcade.png", name: "Chess Classic",  desc: "Strategy & Board Games", tag: "Free" },
  { icon: "/images/icon-f1.png",     name: "Dice Roller 3D", desc: "Roll & Win with Friends" },
  { icon: "/images/icon-cosmos.png", name: "Card Royale",    desc: "Solitaire & Card Battles" },
];

export default function ArcadePage() {
  const [dot, setDot] = useState(0);
  return (
    <main className="relative w-screen h-screen overflow-hidden select-none">
      <div className="absolute inset-0 z-0">
        <Image src="/images/arcade.png" alt="Arcade" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      <Sidebar />
      <BgSwitcher />

      {/* Glass panel */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] max-w-[90vw] rounded-[32px] overflow-hidden fade-up"
        style={{
          background: "rgba(255, 20, 120, 0.10)",
          backdropFilter: "blur(40px) saturate(180%)",
          WebkitBackdropFilter: "blur(40px) saturate(180%)",
          border: "1px solid rgba(255,100,180,0.28)",
          boxShadow: "0 20px 80px rgba(200,0,100,0.3), inset 0 1px 0 rgba(255,150,200,0.25)",
        }}
      >
        <div className="flex items-center justify-between px-6 pt-5 pb-3">
          <button className="flex items-center gap-1 text-white font-semibold text-sm hover:opacity-80 transition-opacity">
            Board Games
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
          <DotsNav total={4} active={dot} onChange={setDot} />
        </div>

        <div className="flex gap-3 px-5 pb-4 overflow-x-auto no-scrollbar">
          {featured.map((card, i) => <FeaturedCard key={i} {...card} />)}
        </div>

        <div className="mx-5 h-px bg-white/10" />

        <div className="px-5 pt-4 pb-5">
          <button className="flex items-center gap-1 text-white font-semibold text-sm mb-3 hover:opacity-80 transition-opacity">
            Top Game Apps
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
          <div className="flex gap-3">
            {appsRow.map((app, i) => <AppRow key={i} {...app} />)}
          </div>
        </div>

        <div className="pb-4 flex justify-center">
          <DotsNav total={3} active={1} onChange={() => {}} />
        </div>
      </div>
    </main>
  );
}
