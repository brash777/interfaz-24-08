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
    tag: "ESSENTIALS",
    tagColor: "#4fc3f7",
    title: "Change Your Word View",
    subtitle: "Microsoft Word · Create a Resume...",
    appIcon: "/images/icon-word.png",
    appName: "Microsoft Word",
    appDesc: "Create a Resume...",
    bg: "linear-gradient(135deg, #1a6ed8 0%, #0a3a8c 100%)",
    image: "/images/tech.png",
  },
  {
    tag: "OUR FAVORITES",
    tagColor: "#f8bbd9",
    title: "A New Way to Play Classic Games",
    subtitle: "Apple Arcade · Game Room...",
    appIcon: "/images/icon-arcade.png",
    appName: "Apple Arcade",
    appDesc: "Play Classic Games",
    bg: "linear-gradient(135deg, #c9376e 0%, #7b1fa2 100%)",
    image: "/images/arcade.png",
  },
  {
    tag: "TRY NOW",
    tagColor: "#ffcdd2",
    title: "Get Behind the Wheel of an F1 Car",
    subtitle: "JigSpace · Unforgettable 3D...",
    appIcon: "/images/icon-f1.png",
    appName: "JigSpace",
    appDesc: "Unforgettable 3D",
    bg: "linear-gradient(135deg, #b71c1c 0%, #1a0a0a 100%)",
    image: "/images/f1.png",
  },
  {
    tag: "INCREDIBLE INDIE",
    tagColor: "#e1bee7",
    title: "Search for Clues in Blackbox",
    subtitle: "Blackbox · Think outside...",
    appIcon: "/images/icon-cosmos.png",
    appName: "Blackbox",
    appDesc: "Think outside the...",
    bg: "linear-gradient(135deg, #4a148c 0%, #1a237e 100%)",
    image: "/images/cosmos.png",
  },
];

const appsRow = [
  { icon: "/images/icon-arcade.png", name: "Rec Room",        desc: "Play & Create Games with Friends", tag: "In-App Purchases" },
  { icon: "/images/icon-f1.png",     name: "Complete HeartX", desc: "Hands-on medical learning" },
  { icon: "/images/icon-cosmos.png", name: "Simply Piano",    desc: "Learn Songs The Fun Way" },
];

export default function HomePage() {
  const [dot, setDot] = useState(0);

  return (
    <main className="relative w-screen h-screen overflow-hidden select-none">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <Image src="/images/sala.png" alt="Sala" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Sidebar */}
      <Sidebar />

      {/* BG Switcher */}
      <BgSwitcher />

      {/* Main glass panel */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] max-w-[90vw] rounded-[32px] overflow-hidden fade-up"
        style={{
          background: "rgba(255,255,255,0.11)",
          backdropFilter: "blur(40px) saturate(180%)",
          WebkitBackdropFilter: "blur(40px) saturate(180%)",
          border: "1px solid rgba(255,255,255,0.22)",
          boxShadow: "0 20px 80px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.25)",
        }}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between px-6 pt-5 pb-3">
          <button className="flex items-center gap-1 text-white font-semibold text-sm hover:opacity-80 transition-opacity">
            Get Started
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
          <DotsNav total={4} active={dot} onChange={setDot} />
        </div>

        {/* Featured cards */}
        <div className="flex gap-3 px-5 pb-4 overflow-x-auto no-scrollbar">
          {featured.map((card, i) => (
            <FeaturedCard key={i} {...card} />
          ))}
        </div>

        {/* Divider */}
        <div className="mx-5 h-px bg-white/10" />

        {/* Apps we love section */}
        <div className="px-5 pt-4 pb-5">
          <button className="flex items-center gap-1 text-white font-semibold text-sm mb-3 hover:opacity-80 transition-opacity">
            Apps and Games We Love
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>

          <div className="flex gap-3">
            {appsRow.map((app, i) => (
              <AppRow key={i} {...app} />
            ))}
          </div>
        </div>

        {/* Bottom dots */}
        <div className="pb-4 flex justify-center">
          <DotsNav total={3} active={0} onChange={() => {}} />
        </div>
      </div>
    </main>
  );
}
