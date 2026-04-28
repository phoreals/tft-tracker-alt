import React from 'react';
import { TrendingUp, TrendingDown, Download, Filter, Verified, Radio, Star } from 'lucide-react';
import { GlassCard } from '../components/GlassCard';

const performanceData = [
  { id: 1, summoner: 'VoidWalker_7', rank: 'Challenger', lp: '+245 LP', delta: '12 Pos.', avg: '3.2', change: '(-0.4)', wr: '68%', top4: 68 },
  { id: 2, summoner: 'LuckyRoll_TFT', rank: 'Grandmaster', lp: '+180 LP', delta: '4 Pos.', avg: '4.1', change: '(0.0)', wr: '52%', top4: 52 },
  { id: 3, summoner: 'TankDiff_Piltover', rank: 'Diamond I', lp: '-42 LP', delta: '2 Pos.', avg: '4.8', change: '(+0.6)', wr: '44%', top4: 44, negative: true },
];

export default function WeeklyStats() {
  return (
    <div className="space-y-8 py-8 px-4">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6">
        <div>
          <h1 className="text-3xl lg:text-5xl font-display font-bold text-on-surface uppercase tracking-tighter">Weekly Delta Report</h1>
          <p className="font-sans text-on-surface-variant/60">Tactical performance audit: Cycle 42.1 (Mon-Sun)</p>
        </div>
        <div className="flex gap-3">
          <button className="hextech-glass px-4 py-2 flex items-center gap-2 label-caps text-xs hover:border-hex-gold/40 transition-all">
            <Filter className="w-4 h-4 text-hex-gold" />
            <span>ALL DIVISIONS</span>
          </button>
          <button className="hextech-glass px-4 py-2 flex items-center gap-2 label-caps text-xs hover:border-hex-gold/40 transition-all">
            <Download className="w-4 h-4 text-hex-gold" />
            <span>EXPORT CSV</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-bento">
        {/* Squad Hero Delta */}
        <GlassCard className="col-span-12 flex flex-col md:flex-row items-center justify-between overflow-hidden p-8 border-hex-gold/30">
          <div className="z-10">
            <span className="label-caps text-hex-gold tracking-[0.3em] text-[10px]">SQUAD WEEKLY DELTA</span>
            <div className="flex items-baseline gap-4 mt-2">
              <span className="text-6xl font-display font-bold text-on-surface">+842 LP</span>
              <div className="flex items-center text-hex-cyan gap-1 bg-hex-cyan/10 px-3 py-1 rounded-full border border-hex-cyan/20">
                <TrendingUp className="w-3 h-3" />
                <span className="data-mono text-[10px]">+12.4% vs Prev. Week</span>
              </div>
            </div>
          </div>
          
          <div className="z-10 flex gap-12 mt-8 md:mt-0">
             {[
               { label: 'WIN RATE', val: '54.2%' },
               { label: 'AVG PLACE', val: '3.82' },
               { label: 'GAMES', val: '142' }
             ].map((stat, i) => (
               <React.Fragment key={stat.label}>
                 {i > 0 && <div className="w-px h-12 bg-hex-gold/20" />}
                 <div className="text-center">
                   <div className="label-caps text-[9px] text-on-surface-variant/40 mb-1">{stat.label}</div>
                   <div className="text-2xl font-bold font-display text-on-surface">{stat.val}</div>
                 </div>
               </React.Fragment>
             ))}
          </div>
        </GlassCard>

        {/* Audit Table */}
        <GlassCard className="col-span-12 p-0" title="PLAYER PERFORMANCE AUDIT">
           <div className="overflow-x-auto">
             <table className="w-full text-left data-mono border-collapse">
               <thead>
                 <tr className="border-b border-hex-gold/10 text-on-surface-variant/40 text-[9px] uppercase tracking-widest bg-surface-dim/40">
                   <th className="px-6 py-4 font-normal">Summoner</th>
                   <th className="px-6 py-4 font-normal">Rank</th>
                   <th className="px-6 py-4 font-normal text-center">LP Change</th>
                   <th className="px-6 py-4 font-normal text-center">Delta</th>
                   <th className="px-6 py-4 font-normal text-center">Avg (Δ)</th>
                   <th className="px-6 py-4 font-normal text-right">Top 4%</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-hex-gold/5">
                 {performanceData.map(row => (
                   <tr key={row.id} className="hover:bg-hex-gold/5 transition-colors group">
                     <td className="px-6 py-6">
                       <div className="flex items-center gap-3">
                         <div className="w-8 h-8 hextech-glass rounded-sm flex items-center justify-center border-hex-gold/40">
                           <Star className="w-4 h-4 text-hex-gold" />
                         </div>
                         <div>
                           <div className="text-on-surface font-display font-bold text-sm tracking-wide">{row.summoner}</div>
                           <div className="text-[9px] text-on-surface-variant/40 uppercase tracking-tighter">Tactical Audit Active</div>
                         </div>
                       </div>
                     </td>
                     <td className="px-6 py-6 transition-all">
                        <div className="flex items-center gap-2">
                           <div className={`w-1.5 h-1.5 rounded-full ${row.negative ? 'bg-on-surface-variant/40' : 'bg-hex-gold-dark'}`} />
                           <span className="text-on-surface text-xs">{row.rank}</span>
                        </div>
                     </td>
                     <td className={`px-6 py-6 text-center font-bold ${row.negative ? 'text-red-400' : 'text-hex-gold'}`}>
                       {row.lp}
                     </td>
                     <td className={`px-6 py-6 text-center ${row.negative ? 'text-red-400' : 'text-hex-cyan'}`}>
                       <div className="flex items-center justify-center gap-1">
                          {row.negative ? <TrendingDown className="w-3 h-3" /> : <TrendingUp className="w-3 h-3" />}
                          <span className="text-xs">{row.delta}</span>
                       </div>
                     </td>
                     <td className="px-6 py-6 text-center">
                        <div className="flex flex-col items-center">
                          <span className="text-on-surface text-sm">{row.avg}</span>
                          <span className={`text-[9px] ${row.negative ? 'text-red-400' : 'text-hex-cyan/60'}`}>{row.change}</span>
                        </div>
                     </td>
                     <td className="px-6 py-6 text-right">
                       <div className="w-24 ml-auto data-mono">
                         <div className="w-full bg-surface-dim h-1.5 rounded-full overflow-hidden">
                           <div className="bg-hex-gold h-full glow-gold" style={{ width: `${row.top4}%` }} />
                         </div>
                         <span className="text-[9px] text-on-surface-variant/60 mt-1 block">{row.wr} WR</span>
                       </div>
                     </td>
                   </tr>
                 ))}
               </tbody>
             </table>
           </div>
        </GlassCard>

        {/* Bottom Insight Row */}
        <GlassCard className="col-span-12 md:col-span-4 p-8" title="META ADAPTABILITY">
           <div className="space-y-6 mt-4">
             {[
               { label: 'K/DA Execution', val: '+18% Success', color: 'bg-hex-cyan' },
               { label: 'Country Re-roll', val: '-12% Success', color: 'bg-red-500' }
             ].map(stat => (
               <div key={stat.label} className="space-y-2">
                 <div className="flex items-center justify-between">
                   <span className="text-xs data-mono text-on-surface-variant">{stat.label}</span>
                   <span className={`text-[10px] font-bold data-mono ${stat.val.includes('+') ? 'text-hex-cyan' : 'text-red-400'}`}>{stat.val}</span>
                 </div>
                 <div className="w-full h-1 bg-surface-dim overflow-hidden rounded-full">
                    <div className={`h-full ${stat.color}`} style={{ width: '60%' }} />
                 </div>
               </div>
             ))}
           </div>
        </GlassCard>

        <GlassCard className="col-span-12 md:col-span-4 flex flex-col items-center justify-center text-center p-8">
           <span className="label-caps text-hex-gold text-[10px] mb-4">MOST IMPROVED</span>
           <div className="relative mb-6">
              <div className="w-20 h-20 rounded-full border-2 border-hex-gold p-1 shadow-2xl">
                 <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBreRwipAXEj0nvB5SV56m1sjJzZXBjcP97ImFCl-SDBNIryfi8lxhTij3AdHE-bJtxpuMdtRGJyc6G6rS_ebXaC85jlB7hipNmXrPULZAS_cUgQib8uiKnmlMLkXF4jLskz0mnq3vIjhvy6Fri4DHj9SGlBkyskxHi0I6tn1QXXpGxIfsOONtjzBYELJos3XLv-4jjoVM2gQAmW45hNw7WI5bYVmVaE_jEWCd9J7aoyk4LWK0IrzPVy86WsHABqRgibq5UguNd3c" 
                    className="w-full h-full object-cover rounded-full"
                    alt="MVP"
                  />
              </div>
              <div className="absolute -bottom-2 -right-2 bg-hex-gold text-on-primary text-[8px] font-black px-2 py-0.5 rounded shadow-lg">MVP</div>
           </div>
           <div className="text-xl font-bold font-display uppercase tracking-widest text-on-surface">LuckyRoll_TFT</div>
           <div className="text-[10px] data-mono text-on-surface-variant/40 mt-2">Gained 180 LP in 12 Games</div>
        </GlassCard>

        <GlassCard className="col-span-12 md:col-span-4 p-8" title="SQUAD OBJECTIVES">
           <div className="space-y-3 mt-4">
             {[
               { label: 'Reach Master Tier (4/5)', active: true },
               { label: 'Avg Placement < 4.0', active: false },
               { label: '100% Top 4 Rate Week', active: false, fade: true }
             ].map((obj, i) => (
               <div key={i} className={`flex items-center gap-4 p-3 hextech-glass rounded border-hex-gold/10 ${obj.fade ? 'opacity-40' : ''}`}>
                 {obj.active ? <Verified className="w-4 h-4 text-hex-gold" /> : <div className="w-4 h-4 rounded-full border border-on-surface-variant/20" />}
                 <span className="label-caps text-[9px] text-on-surface-variant">{obj.label}</span>
               </div>
             ))}
           </div>
        </GlassCard>
      </div>
    </div>
  );
}
