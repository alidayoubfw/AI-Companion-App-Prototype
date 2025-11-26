import React from 'react';
import { Home, MessageSquare, Users, User, Mic } from 'lucide-react';
import { useLanguage } from './LanguageContext';

type Tab = 'home' | 'conversations' | 'companions' | 'profile';

interface BottomNavProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const { t } = useLanguage();

  const navItems = [
    { id: 'home', icon: Home, label: t('nav_home') },
    { id: 'conversations', icon: MessageSquare, label: t('history') },
    { id: 'companions', icon: Users, label: t('nav_companions') },
    { id: 'profile', icon: User, label: t('nav_profile') },
  ] as const;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 pb-safe px-6 py-3 z-50 max-w-md mx-auto">
      <div className="flex items-center justify-between">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              // @ts-ignore - Casting issue with specific string literals
              onClick={() => onTabChange(item.id as Tab)}
              className={`flex flex-col items-center gap-1 transition-colors duration-200 ${
                isActive ? 'text-teal-600' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <item.icon 
                size={24} 
                strokeWidth={isActive ? 2.5 : 2} 
                className={isActive ? "scale-110 transition-transform" : ""}
              />
              <span className="text-xs font-medium uppercase tracking-wide">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
