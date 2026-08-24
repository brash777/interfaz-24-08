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
    tag: "INCREDIBLE INDIE",
    tagColor: "#e1bee7",
    title: "Search for Clues in Blackbox",
    subtitle: "Blackbox · Think outside the box",
    appIcon: "/images/icon-cosmos.png",
    appName: "Blackbox",
    appDesc: "Think outside the...",
    bg: "linear-gradient(135deg, #4a148c 0%, #1a237e 100%)",
    image: "/images/cosmos.png",
  },
  {
    tag: "EXPLORE",
    tagColor: "#b3e5fc",
    title: "Journey Through the Cosmos",
    subtitle: "NASA · Space exploration app",
    appIcon: "/images/icon-cosmos.png",
    appName: "NASA App",
    appDesc: "Space Exploration",
    bg: "linear-gradient(135deg, #1565c0 0%, #0d47a1 100%)",
    image: "/images/cosmos.png",
  },
  {
    tag: "MIND BENDING",
    tagColor: "#ce93d8",
    title: "Bubble Universe AR",
    subtitle: "Float through quantum realities",
    appIcon: "/images/icon-arcade.png",
    appName: "Bubble Universe",
    appDesc: "Quantum AR Experience",
    bg: "linear-gradient(135deg, #6a1b9a 0%, #283593 100%)",
    image: "/images/cosmos.png",
  },
  {
    tag: "STARGAZER",
    tagColor: "#b2ebf2",
    title: "Star Walk — Sky Map Live",
    subtitle: "Identify stars in real-time",
    appIcon: "/images/icon-word.png",
    appName: "Star Walk 2",
    appDesc: "Astronomy Guide",
    bg: "linear-gradient(135deg, #00695c 0%, #1a237e 100%)",
    image: "/images/cosmos.png",
  },
];

const appsRow = [
  { icon: "/images/icon-cosmos.png", name: "SkySafari 7",  desc: "Advanced Astronomy App", tag: "Premium" },
  { icon: "/images/icon-arcade.png", name: "Solar Walk",   desc: "3D Solar System Explorer" },
  { icon: "/images/icon-f1.png",     name: "Cosmos Radio", desc: "Deep Space Ambient Sounds" },
];

export default function CosmosPage() {
  const [dot, setDot] = useState(0);
  return (
    <main className="relative w-screen h-screen overflow-hidden select-none">
      <div className="absolute inset-0 z-0">
        <Image src="/images/cosmos.png" alt="Cosmos" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-black/35" />
      </div>

      <Sidebar />
      <BgSwitcher />

      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] max-w-[90vw] rounded-[32px] overflow-hidden fade-up"
        style={{
          background: "rgba(80, 20, 180, 0.12)",
          backdropFilter: "blur(40px) saturate(200%)",
          WebkitBackdropFilter: "blur(40px) saturate(200%)",
          border: "1px solid rgba(140,80,255,0.30)",
          boxShadow: "0 20px 80px rgba(80,0,200,0.35), inset 0 1px 0 rgba(180,120,255,0.25)",
        }}
      >
        <div className="flex items-center justify-between px-6 pt-5 pb-3">
          <button className="flex items-center gap-1 text-white font-semibold text-sm hover:opacity-80 transition-opacity">
            Cosmos & Science
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
          <DotsNav total={4} active={dot} onChange={setDot} />
        </div>

        <div className="flex gap-3 px-5 pb-4 overflow-x-auto no-scrollbar">
          {featured.map((card, i) => <FeaturedCard key={i} {...card} />)}
        </div>

        <div className="mx-5 h-px bg-purple-400/20" />

        <div className="px-5 pt-4 pb-5">
          <button className="flex items-center gap-1 text-white font-semibold text-sm mb-3 hover:opacity-80 transition-opacity">
            Space Apps
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
          <div className="flex gap-3">
            {appsRow.map((app, i) => <AppRow key={i} {...app} />)}
          </div>
        </div>

        <div className="pb-4 flex justify-center">
          <DotsNav total={3} active={0} onChange={() => {}} />
        </div>
      </div>
    </main>
  );
}
