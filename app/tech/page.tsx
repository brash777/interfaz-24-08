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
    tagColor: "#b3e5fc",
    title: "Next-Gen UI Design Tools",
    subtitle: "Figma · Design at the speed of thought",
    appIcon: "/images/icon-word.png",
    appName: "Figma",
    appDesc: "UI Design Tool",
    bg: "linear-gradient(135deg, #0277bd 0%, #01579b 100%)",
    image: "/images/tech.png",
  },
  {
    tag: "DEVELOPER PICK",
    tagColor: "#c8e6c9",
    title: "Code on the Go with Cursor",
    subtitle: "AI-powered coding assistant",
    appIcon: "/images/icon-word.png",
    appName: "Cursor AI",
    appDesc: "Smart Code Editor",
    bg: "linear-gradient(135deg, #2e7d32 0%, #1b5e20 100%)",
    image: "/images/tech.png",
  },
  {
    tag: "PRODUCTIVITY",
    tagColor: "#fff9c4",
    title: "Linear — Ship Faster",
    subtitle: "Modern project management",
    appIcon: "/images/icon-cosmos.png",
    appName: "Linear",
    appDesc: "Project Management",
    bg: "linear-gradient(135deg, #5c6bc0 0%, #283593 100%)",
    image: "/images/tech.png",
  },
  {
    tag: "NEW RELEASE",
    tagColor: "#ffe0b2",
    title: "Glass UI Components Kit",
    subtitle: "Glassmorphism design system",
    appIcon: "/images/icon-arcade.png",
    appName: "Glass UI Kit",
    appDesc: "Design Components",
    bg: "linear-gradient(135deg, #0288d1 0%, #6a1b9a 100%)",
    image: "/images/tech.png",
  },
];

const appsRow = [
  { icon: "/images/icon-word.png",   name: "VS Code",       desc: "Code Editor · Microsoft", tag: "Free" },
  { icon: "/images/icon-cosmos.png", name: "Notion AI",     desc: "All-in-one Workspace" },
  { icon: "/images/icon-arcade.png", name: "GitHub Mobile", desc: "Code Review On The Go" },
];

export default function TechPage() {
  const [dot, setDot] = useState(0);
  return (
    <main className="relative w-screen h-screen overflow-hidden select-none">
      <div className="absolute inset-0 z-0">
        <Image src="/images/tech.png" alt="Tech" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-blue-900/30" />
      </div>

      <Sidebar />
      <BgSwitcher />

      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] max-w-[90vw] rounded-[32px] overflow-hidden fade-up"
        style={{
          background: "rgba(0, 100, 220, 0.10)",
          backdropFilter: "blur(40px) saturate(200%)",
          WebkitBackdropFilter: "blur(40px) saturate(200%)",
          border: "1px solid rgba(100,180,255,0.30)",
          boxShadow: "0 20px 80px rgba(0,100,200,0.35), inset 0 1px 0 rgba(150,210,255,0.25)",
        }}
      >
        <div className="flex items-center justify-between px-6 pt-5 pb-3">
          <button className="flex items-center gap-1 text-white font-semibold text-sm hover:opacity-80 transition-opacity">
            Tech & Productivity
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
          <DotsNav total={4} active={dot} onChange={setDot} />
        </div>

        <div className="flex gap-3 px-5 pb-4 overflow-x-auto no-scrollbar">
          {featured.map((card, i) => <FeaturedCard key={i} {...card} />)}
        </div>

        <div className="mx-5 h-px bg-blue-400/20" />

        <div className="px-5 pt-4 pb-5">
          <button className="flex items-center gap-1 text-white font-semibold text-sm mb-3 hover:opacity-80 transition-opacity">
            Developer Tools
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
