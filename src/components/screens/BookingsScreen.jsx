import React from 'react';
import { CalendarCheck, Clock, Zap, MapPin, ChevronRight, FileText, CheckCircle2 } from 'lucide-react';
import { translations } from '../../data/translations';

export function BookingsScreen({
  activeChargingSession,
  onOpenLiveCharging,
  lang,
  onNavigateHome
}) {
  const t = translations[lang];
  const [activeTab, setActiveTab] = React.useState('upcoming'); // 'upcoming' | 'history'

  // Sample past booking history in Jaipur
  const historyBookings = [
    {
      id: "BK-8841",
      stationNameEn: "C-Scheme – Central Park Hub",
      stationNameHi: "सी-स्कीम – सेन्ट्रल पार्क हब",
      date: "26 Nov 2026, 11:30 AM",
      pillar: "JP-CS-02",
      units: "18.4 kWh",
      amount: "₹270.00",
      status: "Completed"
    },
    {
      id: "BK-8102",
      stationNameEn: "Jaipur Airport – Terminal 2 Plaza",
      stationNameHi: "जयपुर एयरपोर्ट – टर्मिनल 2 प्लाजा",
      date: "21 Nov 2026, 04:15 PM",
      pillar: "JP-AP-01",
      units: "24.1 kWh",
      amount: "₹392.00",
      status: "Completed"
    },
    {
      id: "BK-7690",
      stationNameEn: "Mansarovar – Metro Station Depot",
      stationNameHi: "मानसरोवर – मेट्रो स्टेशन डिपो",
      date: "14 Nov 2026, 09:00 AM",
      pillar: "JP-MS-03",
      units: "20.0 kWh",
      amount: "₹252.00",
      status: "Completed"
    }
  ];

  return (
    <div className="flex-1 flex flex-col overflow-y-auto px-4 py-2 space-y-3">
      {/* Header */}
      <div>
        <h1 className="text-xl font-black text-[#202824]">
          {t.bookingsTitle}
        </h1>
        <p className="text-xs text-[#596560]">
          {lang === 'hi' ? 'आपके चार्जिंग स्लॉट और पुराना रिकॉर्ड' : 'Your charging reservations and history'}
        </p>
      </div>

      {/* Active Session Card if any */}
      {activeChargingSession && (
        <div
          onClick={onOpenLiveCharging}
          className="bg-gradient-to-r from-[#145C43] to-[#20A477] text-white p-4 rounded-3xl shadow-lg cursor-pointer tap-active flex items-center justify-between"
        >
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-bold bg-white/20 backdrop-blur-xs px-2.5 py-0.5 rounded-full w-max">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
              <span>{t.activeChargingBanner}</span>
            </div>
            <h3 className="text-base font-black">
              {lang === 'hi' ? activeChargingSession.station.nameHi : activeChargingSession.station.nameEn}
            </h3>
            <p className="text-xs text-white/80">
              Pillar {activeChargingSession.pillar.id} • Live Session
            </p>
          </div>
          <ChevronRight size={24} className="text-white" />
        </div>
      )}

      {/* Tabs */}
      <div className="flex bg-[#E8ECE9] p-1 rounded-2xl text-xs font-bold">
        <button
          onClick={() => setActiveTab('upcoming')}
          className={`flex-1 py-2 rounded-xl transition-all ${
            activeTab === 'upcoming'
              ? 'bg-white text-[#145C43] shadow-sm'
              : 'text-gray-600'
          }`}
        >
          {t.tabUpcoming}
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`flex-1 py-2 rounded-xl transition-all ${
            activeTab === 'history'
              ? 'bg-white text-[#145C43] shadow-sm'
              : 'text-gray-600'
          }`}
        >
          {t.tabCompleted} ({historyBookings.length})
        </button>
      </div>

      {/* Tab 1: Upcoming Bookings */}
      {activeTab === 'upcoming' && (
        <div className="space-y-3">
          {activeChargingSession ? (
            <div className="bg-white rounded-3xl p-4 border border-[#E2E8E4] shadow-sm text-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-[#145C43] text-sm">Active Reservation</span>
                <span className="px-2 py-0.5 rounded-full bg-[#E8F3EE] text-[#145C43] font-bold text-[10px]">
                  NOW
                </span>
              </div>
              <p className="font-bold text-[#202824]">
                {lang === 'hi' ? activeChargingSession.station.nameHi : activeChargingSession.station.nameEn}
              </p>
              <div className="flex items-center justify-between text-gray-500 pt-1">
                <span>Pillar: {activeChargingSession.pillar.id}</span>
                <button
                  onClick={onOpenLiveCharging}
                  className="font-bold text-[#145C43] hover:underline"
                >
                  {lang === 'hi' ? 'लाइव देखें →' : 'View Live →'}
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-6 border border-[#E2E8E4] shadow-sm text-center space-y-3 my-4">
              <CalendarCheck size={36} className="text-gray-400 mx-auto" />
              <p className="text-xs text-gray-600">
                {t.noUpcoming}
              </p>
              <button
                onClick={onNavigateHome}
                className="px-4 py-2.5 bg-[#145C43] hover:bg-[#1a7556] text-white rounded-xl text-xs font-bold tap-active"
              >
                {lang === 'hi' ? 'स्टेशन खोजें' : 'Find Station'}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Completed History */}
      {activeTab === 'history' && (
        <div className="space-y-2.5">
          {historyBookings.map((b) => (
            <div
              key={b.id}
              className="bg-white rounded-3xl p-4 border border-[#E2E8E4] shadow-sm text-xs space-y-1.5"
            >
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-[#202824] text-sm">
                  {lang === 'hi' ? b.stationNameHi : b.stationNameEn}
                </h4>
                <span className="font-black text-[#145C43] text-sm">{b.amount}</span>
              </div>
              <div className="flex items-center justify-between text-gray-500 text-[11px]">
                <span>{b.date}</span>
                <span>Pillar: {b.pillar} • {b.units}</span>
              </div>
              <div className="flex items-center justify-between pt-1 border-t border-gray-100 text-[11px]">
                <span className="text-[#20A477] font-bold flex items-center gap-1">
                  <CheckCircle2 size={12} />
                  {lang === 'hi' ? 'सफल चार्जिंग' : 'Completed'}
                </span>
                <span className="text-gray-400 font-mono text-[10px]">{b.id}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
