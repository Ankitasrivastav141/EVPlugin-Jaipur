import React from 'react';
import { X, Battery, AlertTriangle, Zap, ArrowRight, ShieldAlert } from 'lucide-react';
import { translations } from '../../data/translations';

export function BatteryAlertModal({
  isOpen,
  onClose,
  batteryLevel,
  setBatteryLevel,
  lang,
  onFindNearestStation
}) {
  if (!isOpen) return null;
  const t = translations[lang];

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-white rounded-3xl p-5 shadow-2xl space-y-4 animate-in zoom-in-95">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Battery size={20} className="text-[#145C43]" />
            <h3 className="text-base font-black text-[#202824]">
              {t.batteryReminderTitle}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-gray-100 text-gray-500"
          >
            <X size={20} />
          </button>
        </div>

        <p className="text-xs text-[#596560]">
          {t.batteryReminderDesc}
        </p>

        {/* Interactive Battery Slider */}
        <div className="bg-[#F8FAF7] p-4 rounded-2xl border border-[#E8ECE9] space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-600">Simulated Battery</span>
            <span className={`text-xl font-black ${
              batteryLevel <= 30
                ? 'text-[#D63031]'
                : batteryLevel <= 35
                ? 'text-[#E67E22]'
                : 'text-[#20A477]'
            }`}>
              {batteryLevel}%
            </span>
          </div>

          <input
            type="range"
            min="10"
            max="100"
            step="1"
            value={batteryLevel}
            onChange={(e) => setBatteryLevel(parseInt(e.target.value))}
            className="w-full accent-[#145C43] h-2 bg-gray-200 rounded-lg cursor-pointer"
          />

          {/* Quick preset trigger pills */}
          <div className="flex items-center justify-between gap-1 pt-1 text-xs">
            <button
              onClick={() => setBatteryLevel(30)}
              className="flex-1 py-1 bg-[#FCE8E8] text-[#D63031] font-bold rounded-lg border border-[#D63031]/30 hover:bg-[#fad4d4]"
            >
              30% (Critical)
            </button>
            <button
              onClick={() => setBatteryLevel(35)}
              className="flex-1 py-1 bg-[#FEF3E6] text-[#E67E22] font-bold rounded-lg border border-[#E67E22]/30 hover:bg-[#fde5c7]"
            >
              35% (Notice)
            </button>
            <button
              onClick={() => setBatteryLevel(75)}
              className="flex-1 py-1 bg-[#E8F3EE] text-[#145C43] font-bold rounded-lg border border-[#20A477]/30 hover:bg-[#d8ecdf]"
            >
              75% (Normal)
            </button>
          </div>
        </div>

        {/* Dynamic Alert Box */}
        {batteryLevel <= 30 ? (
          <div className="bg-[#FCE8E8] border-2 border-[#D63031] rounded-2xl p-3 text-xs text-[#931718] flex items-start gap-2.5">
            <ShieldAlert size={20} className="text-[#D63031] shrink-0 mt-0.5" />
            <div>
              <p className="font-extrabold text-[13px]">
                {lang === 'hi' ? 'गंभीर चेतावनी: 30% बैटरी शेष!' : 'Critical Alert: 30% Battery!'}
              </p>
              <p className="text-[11px] mt-0.5 leading-snug">
                {t.alert30}
              </p>
            </div>
          </div>
        ) : batteryLevel <= 35 ? (
          <div className="bg-[#FEF3E6] border-2 border-[#E67E22] rounded-2xl p-3 text-xs text-[#8C4600] flex items-start gap-2.5">
            <AlertTriangle size={20} className="text-[#E67E22] shrink-0 mt-0.5" />
            <div>
              <p className="font-extrabold text-[13px]">
                {lang === 'hi' ? 'बैटरी सूचना: 35% शेष' : 'Battery Notice: 35% Remaining'}
              </p>
              <p className="text-[11px] mt-0.5 leading-snug">
                {t.alert35}
              </p>
            </div>
          </div>
        ) : (
          <div className="bg-[#E8F3EE] border border-[#20A477]/40 rounded-2xl p-3 text-xs text-[#145C43] text-center">
            <p className="font-bold">
              {lang === 'hi' ? 'बैटरी पर्याप्त है। यात्रा का आनंद लें।' : 'Battery level is healthy. Safe travels!'}
            </p>
          </div>
        )}

        {/* Action Button: Find Nearest Charging Station */}
        <button
          onClick={() => {
            onClose();
            onFindNearestStation();
          }}
          className="w-full py-3.5 bg-[#145C43] hover:bg-[#1a7556] text-white rounded-2xl font-bold text-sm flex items-center justify-center gap-2 shadow-md tap-active"
        >
          <span>{t.findNearestBtn}</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
