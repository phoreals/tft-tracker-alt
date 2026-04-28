import React from 'react';
import { Search, TrendingUp, Zap, Hexagon, Shield, Swords } from 'lucide-react';
import { motion } from 'motion/react';
import { GlassCard } from '../components/GlassCard';

export default function Dashboard() {
  return (
    <div className="space-y-16 py-12 lg:py-24">
      {/* Hero Search Section */}
      <section className="flex flex-col items-center justify-center text-center space-y-8 px-4">
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           className="space-y-2"
        >
          <p className="label-caps text-hex-gold tracking-[0.3em]">Tactical Intelligence Interface</p>
          <h2 className="font-display text-4xl lg:text-7xl font-bold text-on-surface uppercase tracking-tight">
            ANALYZE YOUR MAGIC
          </h2>
        </motion.div>

        <div className="w-full max-w-3xl hextech-glass p-2 rounded-xl flex items-center gap-2 group focus-within:ring-2 focus-within:ring-hex-gold/30 transition-all duration-500">
          <div className="px-4 border-r border-outline-variant flex items-center gap-2">
            <span className="label-caps text-xs text-on-surface-variant">EUW</span>
          </div>
          <input 
            className="flex-1 bg-transparent border-none focus:ring-0 font-display text-lg text-on-surface placeholder:text-on-surface-variant/30 px-4" 
            placeholder="Riot ID #Tagline" 
            type="text" 
          />
          <button className="bg-hex-gold hover:brightness-110 text-on-primary px-8 py-3 rounded-lg label-caps flex items-center gap-2 transition-all glow-gold">
            <span>SEARCH</span>
            <Search className="w-4 h-4" />
          </button>
        </div>

        <div className="flex flex-wrap justify-center gap-4 data-mono text-xs text-on-surface-variant/60">
          <span>TRENDING:</span>
          {['Dishsoapy#NA1', 'Setsuko#TTV', 'Milk#DOG'].map(id => (
            <a key={id} href="#" className="hover:text-hex-gold underline decoration-hex-gold/20 underline-offset-4 transition-colors">{id}</a>
          ))}
        </div>
      </section>

      {/* Featured Section */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-bento px-4">
        <GlassCard className="md:col-span-8 min-h-[400px] justify-between p-8">
           <div className="absolute inset-0 bg-gradient-to-br from-hex-gold/5 transition-opacity pointer-events-none" />
           
           <div className="flex flex-col md:flex-row justify-between items-start gap-8">
             <div className="space-y-6">
               <span className="bg-hex-gold/10 text-hex-gold px-3 py-1 label-caps text-[10px] rounded-full border border-hex-gold/30">FEATURED PLAYER</span>
               <div className="flex items-center gap-6">
                 <div className="w-20 h-20 rounded-full border-2 border-hex-gold p-1 shadow-2xl">
                   <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDNv4se-PtQx3wznQHll5V2lnvQPaS1Mzm0ZFHN8t7urVSOSpstoBCVlqGtXyGUG7i2wl6cTaE4lKOhZEA-ydo8movkohwgjdZrafMfypAnmocx_SO0OMj3_DYJcB2KEamjPOcTK9x-PZBPBgU3AQ9ne6UVRZf94ny70kXITzfAHOPsSJib7eZr2QvC7MN2Ti4nt41WU-4IfcigaCecqoUlY234eq5BauaasxbZH4ebAoEvQlkF18GR5jNv_wAkXTCF7x0qqGd7p_E" 
                    className="w-full h-full object-cover rounded-full"
                    alt="Featured Avatar"
                  />
                 </div>
                 <div>
                   <h3 className="text-3xl font-bold font-display text-on-surface">LEGDAY#EUW</h3>
                   <div className="flex items-center gap-3 mt-1">
                     <span className="data-mono text-hex-gold">RANK 12</span>
                     <span className="text-on-surface-variant/30">•</span>
                     <span className="data-mono text-hex-cyan">CHALLENGER 1,542 LP</span>
                   </div>
                 </div>
               </div>
             </div>

             <div className="text-right">
               <p className="label-caps text-[10px] text-on-surface-variant/60 mb-1">RECENT WINRATE</p>
               <p className="text-6xl font-display font-bold text-hex-gold glow-text">62.4%</p>
             </div>
           </div>

           <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
             {[
               { label: 'AVG RANK', value: '#2.4' },
               { label: 'TOP 4%', value: '78%' },
               { label: 'MATCHES', value: '142' },
               { label: 'MAIN TRAIT', value: 'ARCANA', color: 'text-hex-purple' }
             ].map(stat => (
               <div key={stat.label} className="bg-white/5 p-4 rounded-lg border border-white/5 backdrop-blur-sm">
                 <p className="label-caps text-[10px] text-on-surface-variant/40 mb-1">{stat.label}</p>
                 <p className={stat.color || "text-on-surface font-bold text-xl"}>{stat.value}</p>
               </div>
             ))}
           </div>
        </GlassCard>

        <GlassCard className="md:col-span-4" title="META SNAPSHOT" headerAction={<span className="data-mono text-[10px] text-on-surface-variant/40">PATCH 14.21</span>}>
          <div className="space-y-4">
            {[
              { id: 1, name: 'ARCANA XERATH', tier: 'S+', avg: '4.12', color: 'border-hex-purple' },
              { id: 2, name: 'CHRONO KARMA', tier: 'S', avg: '4.35', color: 'border-hex-cyan' },
              { id: 3, name: 'MULTISTRIKER KASS', tier: 'A+', avg: '4.48', color: 'border-hex-gold' }
            ].map(comp => (
              <div key={comp.id} className={`flex items-center justify-between p-3 bg-white/5 rounded-lg border-l-4 ${comp.color}`}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-surface-bright rounded hextech-border overflow-hidden" />
                  <div>
                    <p className="data-mono text-xs font-bold text-on-surface">{comp.name}</p>
                    <p className="text-[10px] text-on-surface-variant/60">Tier {comp.tier} • {comp.avg} Avg</p>
                  </div>
                </div>
                <TrendingUp className="w-4 h-4 text-hex-gold/60" />
              </div>
            ))}
          </div>
          <button className="w-full mt-auto py-3 border border-hex-gold/20 hover:bg-hex-gold/10 transition-all label-caps text-[10px] text-hex-gold rounded mt-6">
            VIEW ALL COMPS
          </button>
        </GlassCard>
      </section>

      {/* Utility Grid */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-bento px-4 pb-24">
         <GlassCard className="md:col-span-3 items-center text-center gap-4">
            <Zap className="w-10 h-10 text-hex-gold" />
            <p className="label-caps text-xs">LIVE TRACKER</p>
            <p className="text-xs text-on-surface-variant/60">Auto-update stats while you play.</p>
         </GlassCard>
         <GlassCard className="md:col-span-3 items-center text-center gap-4">
            <Hexagon className="w-10 h-10 text-hex-cyan" />
            <p className="label-caps text-xs">TEAM BUILDER</p>
            <p className="text-xs text-on-surface-variant/60">Simulate board power levels.</p>
         </GlassCard>
         <GlassCard className="md:col-span-6 flex-row items-center justify-between">
           <div className="space-y-1 text-left">
             <p className="label-caps text-xs text-hex-purple">AUGMENT PERFORMANCE</p>
             <p className="text-2xl font-bold font-display uppercase">DISCOVER HIDDEN VALUE</p>
           </div>
           <div className="flex -space-x-4">
             {[Shield, Swords, Zap].map((Icon, i) => (
               <div key={i} className="w-12 h-12 rounded-full hextech-glass flex items-center justify-center border-hex-gold/40">
                 <Icon className="w-6 h-6 text-hex-gold" />
               </div>
             ))}
           </div>
         </GlassCard>
      </section>
    </div>
  );
}
