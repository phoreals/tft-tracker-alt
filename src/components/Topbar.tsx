import React from 'react';
import { Bell, Settings, Search } from 'lucide-react';
import { motion } from 'motion/react';

export default function Topbar() {
  return (
    <header className="flex justify-between items-center w-full px-6 py-3 h-16 sticky top-0 z-50 bg-surface-dim/80 backdrop-blur-xl border-b border-hex-gold/20 shadow-2xl">
      <div className="flex items-center gap-8">
        <h1 className="text-xl font-black tracking-tighter text-hex-gold font-display uppercase">
          HEXTECH ANALYTICS
        </h1>
        <nav className="hidden lg:flex items-center gap-6">
          {['Profile', 'Match History', 'Meta Trends', 'Leaderboards'].map((item) => (
            <a 
              key={item}
              href="#" 
              className={`label-caps text-xs transition-colors ${
                item === 'Meta Trends' 
                  ? "text-hex-gold border-b-2 border-hex-gold pb-1" 
                  : "text-on-surface-variant/60 hover:text-on-surface"
              }`}
            >
              {item}
            </a>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden sm:flex flex-col items-end">
          <span className="label-caps text-[10px] text-hex-gold/80">SYNCED: 2M AGO</span>
          <button className="text-[10px] font-bold text-on-primary bg-hex-gold px-3 py-1 rounded-sm hover:brightness-110 transition-all active:scale-95 glow-gold">
            SYNC DATA
          </button>
        </div>
        
        <div className="flex items-center gap-2">
          <button className="p-2 text-on-surface-variant hover:bg-white/5 rounded-full transition-all">
            <Bell className="w-5 h-5" />
          </button>
          <button className="p-2 text-on-surface-variant hover:bg-white/5 rounded-full transition-all">
            <Settings className="w-5 h-5" />
          </button>
          <div className="w-8 h-8 rounded border border-hex-gold/30 bg-surface-bright overflow-hidden ml-2 shadow-inner">
             <img 
               src="https://lh3.googleusercontent.com/aida-public/AB6AXuA-P45WCgFt0u0x76IwYat5ZwznWWd8KT1rSvEh2v_3qu3mGyFUmzfAtLrVFpgRspL65i6d8-BYxRb0X8odNA4zyMPJIzUSB0scjzk-opModPsIJ30GmrKuYxaOGL1o0ORY7UydsCzBdu6pfBbXjiiLNhaS52m8oC9HlCWdG_ykj-7Xx5-FLeLsG_cic1-2p3GHyC_qJicmQuBKOauTjt2LvsB01wvHZeP-p7ssblLKyxuPoXTjj5V1BjKWwGGFhV83AmXiZJ4ad5M"
               alt="User Avatar"
               className="w-full h-full object-cover"
             />
          </div>
        </div>
      </div>
    </header>
  );
}
