import React from 'react';
import { Home, CalendarCheck, User, Zap } from 'lucide-react';
import { translations } from '../data/translations';

export function BottomNav({ currentTab, setCurrentTab, lang, isChargingActive }) {
  const t = translations[lang];

  const navItems = [
    {
      id: 'home',
      label: t.navHome,
      icon: Home
    },
    {
      id: 'bookings',
      label: t.navBookings,
      icon: CalendarCheck,
      badge: isChargingActive ? 'LIVE' : null
    },
    {
      id: 'profile',
      label: t.navProfile,
      icon: User
    }
  ];

  return (
    <nav className="w-full bg-white border-t border-[#E2E8E4] px-4 py-2 flex items-center justify-around z-30 shadow-[0_-4px_16px_rgba(0,0,0,0.04)] select-none">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = currentTab === item.id;

        return (
          <button
            key={item.id}
            onClick={() => setCurrentTab(item.id)}
            className={`flex-1 py-1 px-2 flex flex-col items-center justify-center rounded-2xl transition-all tap-active relative ${
              isActive
                ? 'text-[#145C43] font-bold'
                : 'text-[#64746D] hover:text-[#202824]'
            }`}
            style={{ minHeight: '52px' }}
          >
            <div className={`relative p-1.5 rounded-xl transition-colors ${
              isActive ? 'bg-[#145C43]/10 text-[#145C43]' : ''
            }`}>
              <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
              {item.badge && (
                <span className="absolute -top-1 -right-2 px-1.5 py-0.2 bg-[#20A477] text-white text-[9px] font-extrabold rounded-full animate-pulse flex items-center gap-0.5 shadow-sm">
                  <Zap size={8} className="fill-white" />
                  {item.badge}
                </span>
              )}
            </div>
            <span className={`text-[12px] mt-0.5 tracking-tight ${isActive ? 'font-bold' : 'font-medium'}`}>
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
