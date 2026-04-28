import React from 'react';
import { motion } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  icon?: React.ElementType;
  headerAction?: React.ReactNode;
  key?: React.Key;
}

export const GlassCard = ({ children, className, title, icon: Icon, headerAction }: GlassCardProps) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className={cn(
      "hextech-glass rounded-lg p-6 flex flex-col relative overflow-hidden group",
      className
    )}
  >
    {(title || Icon || headerAction) && (
      <div className="flex items-center justify-between mb-6">
        {title && (
          <h3 className="label-caps text-on-surface flex items-center gap-2">
            {Icon && <Icon className="w-4 h-4 text-hex-gold" />}
            {title}
          </h3>
        )}
        {headerAction && <div>{headerAction}</div>}
      </div>
    )}
    {children}
  </motion.div>
);

interface BottomNavProps {
  activePage: string;
  setActivePage: (page: string) => void;
}

export const BottomNav = ({ activePage, setActivePage }: BottomNavProps) => {
  const items = [
    { id: 'overview', icon: 'groups', label: 'Overview' },
    { id: 'analytics', icon: 'analytics', label: 'Stats' },
    { id: 'players', icon: 'person_search', label: 'Players' },
    { id: 'stats', icon: 'settings', label: 'More' }
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-surface-dim/95 backdrop-blur-xl border-t border-hex-gold/10 flex items-center justify-around px-4 z-[100]">
      {items.map((item) => (
        <button
          key={item.id}
          onClick={() => setActivePage(item.id)}
          className={cn(
            "flex flex-col items-center gap-1 transition-colors",
            activePage === item.id ? "text-hex-gold" : "text-on-surface-variant/60"
          )}
        >
          <span className="material-symbols-outlined text-xl">{item.icon}</span>
          <span className="label-caps text-[8px]">{item.label}</span>
        </button>
      ))}
    </nav>
  );
};
