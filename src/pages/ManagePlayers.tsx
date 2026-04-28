import React from 'react';
import { UserPlus, Users, Trash2, ShieldCheck, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import { GlassCard } from '../components/GlassCard';

const players = [
  { id: 1, name: 'Faker', tag: 'KR1', tier: 'CHALLENGER', winRate: '64.2%', elite: true },
  { id: 2, name: 'ShowMaker', tag: 'DK1', tier: 'GRANDMASTER', winRate: '58.7%', elite: false },
  { id: 3, name: 'Caps', tag: 'G2', tier: 'GRANDMASTER', winRate: '55.1%', elite: false },
  { id: 4, name: 'Chovy', tag: 'GEN', tier: 'CHALLENGER', winRate: '71.3%', elite: true },
];

export default function ManagePlayers() {
  return (
    <div className="space-y-8 py-8">
      <div className="mb-4">
        <h1 className="text-3xl lg:text-5xl font-display font-bold text-on-surface uppercase mb-2">Squad Management</h1>
        <p className="text-on-surface-variant font-sans max-w-2xl">
          Configure the specific players to track for deep-dive performance analysis. Data for these accounts is synced every 2 minutes.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-bento">
        {/* Add Player Form */}
        <div className="lg:col-span-4 flex flex-col gap-bento">
          <GlassCard title="ADD SUMMONER" icon={UserPlus}>
            <form className="space-y-6" onSubmit={e => e.preventDefault()}>
              <div className="relative">
                <label className="label-caps text-[10px] text-on-surface-variant/40 mb-2 block">RIOT ID</label>
                <input 
                  className="w-full bg-surface-dim/50 border-b border-hex-gold/20 focus:border-hex-cyan focus:ring-0 text-on-surface py-2 px-0 transition-all font-display" 
                  placeholder="e.g. Hide on bush" 
                />
              </div>
              <div className="relative">
                <label className="label-caps text-[10px] text-on-surface-variant/40 mb-2 block">TAGLINE</label>
                <input 
                  className="w-full bg-surface-dim/50 border-b border-hex-gold/20 focus:border-hex-cyan focus:ring-0 text-on-surface py-2 px-0 transition-all font-display" 
                  placeholder="e.g. KR1" 
                />
              </div>
              <button className="w-full bg-hex-gold text-on-primary label-caps py-4 rounded hover:brightness-110 transition-all shadow-lg shadow-hex-gold/10">
                AUTHORIZE & ADD PLAYER
              </button>
            </form>
          </GlassCard>

          <GlassCard>
            <div className="flex justify-between items-center mb-4">
              <span className="label-caps text-[10px] text-on-surface-variant/40 uppercase">TRACKING CAPACITY</span>
              <span className="data-mono text-hex-gold">8 / 10</span>
            </div>
            <div className="w-full bg-surface-dim h-1 rounded-full overflow-hidden">
               <div className="h-full bg-hex-gold glow-gold w-[80%]" />
            </div>
            <p className="text-[11px] text-on-surface-variant/40 mt-4 leading-relaxed italic">
              Advanced analytics are restricted to 10 tracked accounts per laboratory license.
            </p>
          </GlassCard>
        </div>

        {/* Player List */}
        <GlassCard className="lg:col-span-8" title="TRACKED PLAYERS" icon={Users} headerAction={
          <div className="flex gap-2">
            <span className="data-mono text-[9px] bg-white/5 px-2 py-1 rounded border border-white/5 uppercase text-hex-cyan">Global Sync Active</span>
          </div>
        }>
          <div className="space-y-3 flex-1 overflow-y-auto max-h-[600px] pr-2">
            {players.map((player) => (
              <motion.div 
                key={player.id}
                whileHover={{ x: 4 }}
                className={`flex items-center justify-between p-4 bg-surface-dim/40 border rounded-lg transition-all group ${
                  player.elite ? 'border-hex-gold/20 hover:border-hex-gold/50' : 'border-white/5 hover:border-hex-cyan/30'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 relative flex items-center justify-center">
                    <div className={`absolute inset-0 border-2 rounded-md rotate-45 transition-transform duration-500 group-hover:rotate-90 ${
                      player.elite ? 'border-hex-gold' : 'border-surface-bright'
                    }`} />
                    <Zap className={player.elite ? "w-5 h-5 text-hex-gold" : "w-5 h-5 text-on-surface-variant/40"} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-display font-bold text-on-surface">{player.name}</span>
                      <span className="text-on-surface-variant/40 data-mono text-xs">#{player.tag}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`label-caps text-[9px] ${player.elite ? 'text-hex-gold' : 'text-hex-cyan'}`}>{player.tier}</span>
                      <span className="w-1 h-1 rounded-full bg-surface-bright" />
                      <span className="data-mono text-[9px] text-on-surface-variant/40">WIN RATE: {player.winRate}</span>
                    </div>
                  </div>
                </div>
                <button className="p-3 text-on-surface-variant/40 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all scale-90 group-hover:scale-100">
                  <Trash2 className="w-5 h-5" />
                </button>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-8 pt-6 border-t border-hex-gold/5 flex items-center justify-center gap-4">
             <div className="flex items-center gap-2">
               <div className="w-2 h-2 rounded-full bg-hex-gold animate-pulse" />
               <span className="label-caps text-[9px] text-on-surface-variant/40">Awaiting match history for 3 players</span>
             </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
