"use client";

import { useState, useEffect } from "react";
import { Wifi, Server, Cpu, Menu } from "lucide-react";
import {
  TabButton,
  ZoneAView,
  ZoneBView,
  ZoneCView,
} from "@/components/custom";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("zoneA");
  const [currentTime, setCurrentTime] = useState<string>("");

  useEffect(() => {
    setTimeout(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 100);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-blue-500/30">
      {/* Top Navigation Bar */}
      <nav className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Menu size={20} className="text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-white tracking-tight">
                  MINEGUARD <span className="text-blue-500">AI</span>
                </h1>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest">
                  Safety Command Center
                </p>
              </div>
            </div>

            <div className="flex items-center gap-6 text-sm">
              <div className="hidden md:flex items-center gap-2 text-emerald-500 bg-emerald-950/30 px-3 py-1 rounded-full border border-emerald-900/50">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                System Operational
              </div>
              <div className="text-slate-400 font-mono">{currentTime}</div>
              <div className="h-8 w-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-bold">
                AD
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab Navigation */}
        <div className="flex overflow-x-auto border-b border-slate-800 mb-8 scrollbar-hide">
          <TabButton
            active={activeTab === "zoneA"}
            onClick={() => setActiveTab("zoneA")}
            icon={Wifi}
          >
            Zone A: The Face (Sensors)
          </TabButton>
          <TabButton
            active={activeTab === "zoneB"}
            onClick={() => setActiveTab("zoneB")}
            icon={Cpu}
          >
            Zone B: The Edge (Inference)
          </TabButton>
          <TabButton
            active={activeTab === "zoneC"}
            onClick={() => setActiveTab("zoneC")}
            icon={Server}
          >
            Zone C: Surface (Analytics)
          </TabButton>
        </div>

        {/* View Rendering */}
        <div className="min-h-[600px]">
          {activeTab === "zoneA" && <ZoneAView />}
          {activeTab === "zoneB" && <ZoneBView />}
          {activeTab === "zoneC" && <ZoneCView />}
        </div>
      </main>
    </div>
  );
}
