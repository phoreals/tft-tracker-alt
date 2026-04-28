import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import { BottomNav } from "./components/GlassCard";
import Dashboard from "./pages/Dashboard";
import TimeAnalytics from "./pages/TimeAnalytics";
import ManagePlayers from "./pages/ManagePlayers";
import WeeklyStats from "./pages/WeeklyStats";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [activePage, setActivePage] = useState("overview");

  const renderPage = () => {
    switch (activePage) {
      case "overview":
        return <Dashboard />;
      case "analytics":
        return <TimeAnalytics />;
      case "players":
        return <ManagePlayers />;
      case "stats":
        return <WeeklyStats />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen relative selection:bg-hex-gold/30 selection:text-hex-gold overflow-x-hidden">
      {/* Background Layer */}
      <div className="fixed inset-0 -z-10 bg-surface">
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfyFPvvete3REmy7xJxeRqOxkp74KLI8p0oOSx5U4ledVvgr8E9VT6-oUcey73ByBssZ6Dm4VWtXQWyli_q5f0uYFSFZ8xygxDENZAbHDIZebwFEa_dxy34ocukq7lwKYKy8twuwthMn38klwfwgPPNbV_P6iQbPhTyDoYpwtko6HzHOESOkg49uijmVXdaQfMhi5zVy3ExIpEFwWno3SDteBis3MpFEZ2quMgq-HUSiL5t9CfOt-shwF3Rb0b5kbtRq4w7auCr1U" 
          alt="Hextech Arena"
          className="w-full h-full object-cover opacity-10 mix-blend-overlay animate-pulse duration-[10s]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-80" />
      </div>

      <Sidebar activePage={activePage} setActivePage={setActivePage} />

      <main className="flex-1 flex flex-col md:ml-64 min-h-screen">
        <Topbar />
        
        <div className="flex-1 px-4 md:px-8 pb-20 md:pb-8 max-w-[1440px] mx-auto w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Global Footer (Desktop) */}
        <footer className="hidden md:flex max-w-[1440px] mx-auto w-full px-8 py-12 border-t border-hex-gold/10 justify-between items-center bg-surface-dim/40 backdrop-blur-md">
          <div className="flex flex-col gap-2">
            <h2 className="text-xl font-black text-hex-gold font-display uppercase italic">HEXTECH ANALYTICS</h2>
            <p className="text-[10px] text-on-surface-variant/40 max-w-xs data-mono">
              Data provided by Riot Games. We are not affiliated with Riot Games or League of Legends.
            </p>
          </div>
          <div className="flex gap-16">
            <div className="space-y-4">
              <p className="label-caps text-[10px] text-hex-gold">PLATFORM</p>
              <ul className="data-mono text-[11px] space-y-2 text-on-surface-variant/60">
                <li><a className="hover:text-hex-cyan transition-colors" href="#">Champions</a></li>
                <li><a className="hover:text-hex-cyan transition-colors" href="#">Items</a></li>
                <li><a className="hover:text-hex-cyan transition-colors" href="#">Augments</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <p className="label-caps text-[10px] text-hex-gold">COMMUNITY</p>
              <ul className="data-mono text-[11px] space-y-2 text-on-surface-variant/60">
                <li><a className="hover:text-hex-cyan transition-colors" href="#">Discord</a></li>
                <li><a className="hover:text-hex-cyan transition-colors" href="#">Twitter</a></li>
                <li><a className="hover:text-hex-cyan transition-colors" href="#">Support</a></li>
              </ul>
            </div>
          </div>
        </footer>
      </main>

      <BottomNav activePage={activePage} setActivePage={setActivePage} />
      
      {/* Floating Action Button (Log Match) */}
      <motion.button 
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 w-14 h-14 bg-hex-gold text-on-primary rounded-full shadow-[0_0_30px_rgba(229,197,135,0.4)] flex items-center justify-center group z-[80] hidden md:flex"
      >
        <span className="text-2xl font-bold">+</span>
        <span className="absolute right-16 bg-surface-bright px-3 py-1.5 rounded border border-hex-gold/30 text-[10px] label-caps whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-2xl">
          LOG NEW MATCH
        </span>
      </motion.button>
    </div>
  );
}
