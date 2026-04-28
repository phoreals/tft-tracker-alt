import React from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  BarChart,
  Bar
} from 'recharts';
import { Clock, TrendingUp, TrendingDown, Users, LineChart as LineChartIcon, Activity } from 'lucide-react';
import { GlassCard } from '../components/GlassCard';

const lineData = [
  { day: 'MON', games: 4 },
  { day: 'TUE', games: 7 },
  { day: 'WED', games: 5 },
  { day: 'THU', games: 9 },
  { day: 'FRI', games: 6 },
  { day: 'SAT', games: 12 },
  { day: 'SUN', games: 8 },
];

const volumeData = Array.from({ length: 24 }, (_, i) => ({
  time: `${i}:00`,
  ranked: Math.floor(Math.random() * 100),
  squad: Math.floor(Math.random() * 80),
}));

export default function TimeAnalytics() {
  return (
    <div className="space-y-8 py-8 animate-in fade-in duration-500">
      <div className="mb-12">
        <span className="label-caps text-hex-gold mb-2 block">TEMPORAL LOGS</span>
        <h2 className="text-5xl font-display font-bold text-on-surface">Time Intelligence</h2>
      </div>

      <div className="grid grid-cols-12 gap-bento">
        {/* Total Time Metric */}
        <GlassCard className="col-span-12 lg:col-span-5 h-full min-h-[300px]">
          <div className="flex items-center justify-between mb-8">
            <span className="label-caps text-on-surface-variant/60">TOTAL SQUAD TIME PLAYED</span>
            <Clock className="w-5 h-5 text-hex-gold" />
          </div>
          
          <div className="flex flex-wrap gap-8 items-baseline">
            <div className="flex flex-col">
              <span className="text-6xl font-bold font-display text-on-surface">14</span>
              <span className="label-caps text-hex-gold/40 text-[10px]">DAYS</span>
            </div>
            <div className="flex flex-col">
              <span className="text-6xl font-bold font-display text-on-surface">08</span>
              <span className="label-caps text-hex-gold/40 text-[10px]">HOURS</span>
            </div>
            <div className="flex flex-col">
              <span className="text-6xl font-bold font-display text-on-surface">22</span>
              <span className="label-caps text-hex-gold/40 text-[10px]">SECONDS</span>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-hex-gold/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="data-mono text-[10px] text-on-surface-variant uppercase">+24% FROM LAST WEEK</span>
              <TrendingUp className="w-3 h-3 text-hex-cyan" />
            </div>
            <span className="data-mono text-[9px] text-on-surface-variant/20 uppercase">Next update in 14:02</span>
          </div>
        </GlassCard>

        {/* Small Stat Grid */}
        <div className="col-span-12 lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-bento">
          {[
            { 
              label: 'PEAK ACTIVITY', 
              value: '20:00 - 23:00', 
              sub: 'TUESDAY', 
              progress: 80, 
              color: 'bg-hex-cyan shadow-[0_0_8px_#00fbfb]' 
            },
            { 
              label: 'AVG. SESSION LENGTH', 
              value: '34.2 MIN', 
              sub: '+2.1 MIN', 
              progress: 60, 
              color: 'bg-hex-gold shadow-[0_0_8px_#e5c587]' 
            },
            { 
              label: 'WIN RATE IMPACT', 
              value: '58.4%', 
              sub: '-1.2%', 
              progress: 58, 
              color: 'bg-red-500 shadow-[0_0_8px_#ef4444]' 
            },
            { 
              label: 'ACTIVE PLAYERS', 
              value: '128', 
              sub: 'LIVE NOW', 
              progress: 100, 
              color: 'bg-hex-cyan/50',
              avatars: true
            }
          ].map((stat, i) => (
            <GlassCard key={`${stat.label}-${i}`} className="p-6">
              <span className="label-caps text-[10px] text-on-surface-variant/60 mb-4 block">{stat.label}</span>
              <div className="flex items-end justify-between">
                <span className="text-2xl font-bold font-display text-on-surface">{stat.value}</span>
                <span className={stat.label === 'WIN RATE IMPACT' ? "text-red-400 data-mono text-[10px]" : "text-hex-cyan data-mono text-[10px]"}>
                  {stat.sub}
                </span>
              </div>
              <div className="w-full h-1 bg-surface-bright mt-4 rounded-full overflow-hidden">
                <div className={`h-full ${stat.color}`} style={{ width: `${stat.progress}%` }} />
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Charts Section */}
        <GlassCard className="col-span-12 lg:col-span-8" title="GAMES PER DAY" icon={LineChartIcon}>
          <div className="h-64 w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={lineData}>
                <defs>
                  <linearGradient id="colorGames" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#e5c587" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#e5c587" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5c58711" vertical={false} />
                <XAxis 
                  dataKey="day" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#d0c5b5', fontSize: 10, fontFamily: 'Space Grotesk' }}
                  dy={10}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#18202b', border: '1px solid #e5c58733', borderRadius: '4px' }}
                  itemStyle={{ color: '#e5c587', fontFamily: 'Space Grotesk', fontSize: '12px' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="games" 
                  stroke="#e5c587" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorGames)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="col-span-12 lg:col-span-4" title="RANK DISTRIBUTION" icon={Activity}>
             <div className="space-y-4 flex-1">
               {[
                 { label: 'Diamond+', val: 12, color: 'bg-hex-gold' },
                 { label: 'Emerald', val: 45, color: 'bg-hex-cyan' },
                 { label: 'Platinum', val: 82, color: 'bg-surface-bright' },
                 { label: 'Gold', val: 31, color: 'bg-surface-bright/50' }
               ].map((item) => (
                 <div key={item.label} className="space-y-1">
                   <div className="flex justify-between data-mono text-[10px] uppercase">
                     <span className="text-on-surface">{item.label}</span>
                     <span className="text-hex-gold">{item.val} Games</span>
                   </div>
                   <div className="h-2 w-full bg-surface-dim rounded-full overflow-hidden">
                     <div className={`h-full ${item.color}`} style={{ width: `${(item.val / 100) * 100}%` }} />
                   </div>
                 </div>
               ))}
             </div>
             <div className="mt-6 p-4 bg-white/5 rounded-lg border border-hex-gold/10">
                <p className="text-[10px] text-on-surface-variant/60 leading-relaxed">
                  Players are currently trending toward <span className="text-hex-cyan font-bold uppercase">Emerald Tier</span> during peak hours. Matchmaking density is 15% higher than average.
                </p>
             </div>
        </GlassCard>

        {/* Session Volume */}
        <GlassCard className="col-span-12" title="REAL-TIME SESSION VOLUME">
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={volumeData}>
                <Bar dataKey="ranked" fill="#e5c587" radius={[2, 2, 0, 0]} />
                <Bar dataKey="squad" fill="#00fbfb" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-8 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-hex-gold rounded-sm" />
              <span className="label-caps text-[9px] text-on-surface-variant">Ranked Solo</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-hex-cyan rounded-sm" />
              <span className="label-caps text-[9px] text-on-surface-variant">Squad Play</span>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
