import React from 'react';
import { 
  Users, 
  LineChart, 
  Calendar, 
  Search, 
  HelpCircle, 
  FileText,
  User 
} from 'lucide-react';
import { motion } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface NavItemProps {
  icon: React.ElementType;
  label: string;
  active?: boolean;
  onClick?: () => void;
}

const NavItem = ({ icon: Icon, label, active, onClick }: NavItemProps) => (
  <button
    onClick={onClick}
    className={cn(
      "flex items-center gap-4 px-6 py-4 transition-all w-full group relative",
      active 
        ? "bg-hex-gold/10 text-hex-gold border-r-4 border-hex-gold" 
        : "text-on-surface-variant hover:text-on-surface hover:bg-white/5"
    )}
  >
    <Icon className={cn("w-5 h-5", active ? "text-hex-gold" : "text-on-surface-variant group-hover:text-on-surface")} />
    <span className="label-caps text-xs">{label}</span>
    {active && (
      <motion.div
        layoutId="active-glow"
        className="absolute inset-0 bg-hex-gold/5 blur-sm"
      />
    )}
  </button>
);

interface SidebarProps {
  activePage: string;
  setActivePage: (page: string) => void;
}

export default function Sidebar({ activePage, setActivePage }: SidebarProps) {
  return (
    <aside className="hidden md:flex flex-col h-screen fixed left-0 w-64 bg-surface-dim/95 backdrop-blur-2xl border-r border-hex-gold/10 z-[60] py-8">
      <div className="px-6 mb-12 flex items-center gap-4">
        <div className="w-12 h-12 rounded-full border-2 border-hex-gold-dark p-1 overflow-hidden glow-gold">
          <img 
            alt="Rank Emblem" 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAIoilAJTC_L4zQpC4aXoPmKJGGiVJXjspEbvkQtrEyCKz1_F5dRGr6gMotvzo7EFz1w-fiDnZLDcxk_pOGYcT1mpE_pb_Rx-PgvLd4Qj0RKc0TAoQXYRCsURBKdUSa0Rjq9yBopKqQkL1WHX8zzKr8u5xDDMTDW03n7RBo8DHK2d9cf2wKpKBuu8AnbJzXqxUkfroADDEpjD8IFwEO5x2jlcyZ6zQ5YS5QxJM_vpI0VEEzxE-tRm7OVSkOVkDHcjbOBsTB-kXIeyQ"
          />
        </div>
        <div>
          <h2 className="label-caps text-[10px] text-hex-gold-dark">CHALLENGER</h2>
          <p className="data-mono text-[10px] text-on-surface-variant/60">Rank 124 EUW</p>
        </div>
      </div>

      <nav className="flex-1 flex flex-col gap-1">
        <NavItem 
          icon={Users} 
          label="Squad Overview" 
          active={activePage === 'overview'} 
          onClick={() => setActivePage('overview')}
        />
        <NavItem 
          icon={LineChart} 
          label="Time Analytics" 
          active={activePage === 'analytics'} 
          onClick={() => setActivePage('analytics')}
        />
        <NavItem 
          icon={Calendar} 
          label="Weekly Stats" 
          active={activePage === 'stats'} 
          onClick={() => setActivePage('stats')}
        />
        <NavItem 
          icon={Search} 
          label="Manage Players" 
          active={activePage === 'players'} 
          onClick={() => setActivePage('players')}
        />
      </nav>

      <div className="px-6 mt-auto flex flex-col gap-1">
        <button className="flex items-center gap-4 py-3 text-on-surface-variant hover:text-on-surface transition-all text-left">
          <HelpCircle className="w-5 h-5" />
          <span className="label-caps text-[10px]">Support</span>
        </button>
        <button className="flex items-center gap-4 py-3 text-on-surface-variant hover:text-on-surface transition-all text-left">
          <FileText className="w-5 h-5" />
          <span className="label-caps text-[10px]">Patch Notes</span>
        </button>
      </div>
    </aside>
  );
}
