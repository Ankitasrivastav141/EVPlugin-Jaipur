import React from 'react';
import { Search, MapPin, Zap, AlertTriangle, ArrowRight, Car, Ban, ChevronRight, Layers, Navigation, ShieldCheck, Umbrella, Wifi } from 'lucide-react';
import { translations } from '../../data/translations';
import { JaipurMap } from '../JaipurMap';

export function HomeScreen({
  stations,
  selectedStation,
  onSelectStation,
  onViewStationDetails,
  lang,
  simulatedBattery,
  onOpenBatteryAlert,
  searchQuery,
  setSearchQuery
}) {
  const t = translations[lang];
  const [showAllList, setShowAllList] = React.useState(false);

  // Filtered station list for search
  const filteredStations = stations.filter((st) => {
    const name = lang === 'hi' ? st.nameHi : st.nameEn;
    const area = lang === 'hi' ? st.areaHi : st.areaEn;
    return (
      name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      area.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  // Active station displayed on the bottom sheet
  const activeStation = selectedStation || filteredStations[0] || stations[0];
  const activeName = lang === 'hi' ? activeStation.nameHi : activeStation.nameEn;
  const activeArea = lang === 'hi' ? activeStation.areaHi : activeStation.areaEn;

  return (
    <div className="flex-1 flex flex-col h-full relative overflow-hidden select-none bg-[#E8EFEA]">
      {/* 1. Ultra-Clean Unified Top Bar (Search + Battery indicator in a single row - Zero Clutter) */}
      <div className="absolute top-2 left-3 right-3 z-30 pointer-events-auto">
        <div className="bg-white/95 backdrop-blur-md rounded-2xl p-1.5 shadow-lg border border-[#CBD5D0]/60 flex items-center gap-2">
          {/* Search Icon & Input */}
          <Search size={16} className="text-gray-400 ml-2 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={lang === 'hi' ? 'जयपुर चार्जिंग हब खोजें...' : 'Find Jaipur charging hub...'}
            className="flex-1 bg-transparent text-xs font-semibold text-[#202824] outline-none placeholder:text-gray-400 py-1"
          />

          {/* Low Battery Alert Pill (Solves Range Anxiety: tap to simulate 30% / 35%) */}
          <button
            onClick={onOpenBatteryAlert}
            className={`px-2.5 py-1.5 rounded-xl text-[11px] font-extrabold flex items-center gap-1 shrink-0 tap-active transition-all ${
              simulatedBattery <= 30
                ? 'bg-[#FCE8E8] text-[#D63031] border border-[#D63031]/40'
                : simulatedBattery <= 35
                ? 'bg-[#FEF3E6] text-[#E67E22] border border-[#E67E22]/40'
                : 'bg-[#E8F3EE] text-[#145C43]'
            }`}
            title="Vehicle Battery Level"
          >
            <Zap size={12} className={simulatedBattery <= 30 ? 'fill-[#D63031]' : 'text-[#20A477]'} />
            <span>{simulatedBattery}%</span>
          </button>
        </div>
      </div>

      {/* 2. Full-Screen Interactive Jaipur Map */}
      <div className="flex-1 w-full h-full relative">
        <JaipurMap
          stations={filteredStations}
          selectedStation={activeStation}
          onSelectStation={(st) => {
            onSelectStation(st);
            setShowAllList(false);
          }}
          lang={lang}
          onViewDetails={onViewStationDetails}
        />
      </div>

      {/* 3. Bottom Problem-Solving Card (Dieter Rams "Less, but better" - Zero Scroll, High Clarity) */}
      <div className="absolute bottom-2 left-3 right-3 z-30 pointer-events-auto">
        {!showAllList ? (
          <div className="bg-white rounded-3xl p-4 shadow-2xl border border-[#E2E8E4] animate-in slide-in-from-bottom-3 duration-150">
            {/* Header: Station Name & Distance */}
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1">
                <span className="text-[10px] font-bold text-[#145C43] uppercase tracking-wider block">
                  {activeArea} • {activeStation.distanceKm} km away
                </span>
                <h3 className="text-base font-black text-[#202824] leading-tight mt-0.5">
                  {activeName}
                </h3>
              </div>

              {/* Status Badge */}
              <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold border shrink-0 ${
                activeStation.isBlocked
                  ? 'bg-[#FCE8E8] text-[#D63031] border-[#D63031]/30'
                  : 'bg-[#E8F3EE] text-[#145C43] border-[#20A477]/30'
              }`}>
                {activeStation.isBlocked
                  ? (lang === 'hi' ? 'अवरुद्ध (ICE-ing)' : 'Blocked (ICE-ing)')
                  : (lang === 'hi' ? `${activeStation.availableChargers} चालू चार्जर` : `${activeStation.availableChargers} Plugs Free`)}
              </span>
            </div>

            {/* THE 3 CRUCIAL SOLUTIONS FROM CASE STUDY (Clean, visual, uncrowded) */}
            <div className="grid grid-cols-3 gap-1.5 mt-3 py-2 px-2 bg-[#F8FAF7] rounded-2xl border border-[#E8ECE9] text-center text-xs">
              {/* Solution 1: Charger Speed */}
              <div>
                <span className="text-[10px] text-gray-500 font-bold block">{t.chargingSpeed}</span>
                <span className="font-extrabold text-[#145C43] text-xs mt-0.5 block">
                  {activeStation.chargingSpeed.split(' ')[0]} kW Fast
                </span>
              </div>

              {/* Solution 2: Parking Bay Sensor (Solves Petrol Car ICE-ing issue!) */}
              <div>
                <span className="text-[10px] text-gray-500 font-bold block">{t.parkingStatus}</span>
                <span className={`font-extrabold text-xs mt-0.5 block ${activeStation.isBlocked ? 'text-[#D63031]' : 'text-[#20A477]'}`}>
                  {activeStation.isBlocked
                    ? (lang === 'hi' ? 'कार ने रोका' : 'Petrol Car in Bay')
                    : (lang === 'hi' ? 'खाली बे (सत्यापित)' : 'Empty EV Bay')}
                </span>
              </div>

              {/* Solution 3: Extreme Heat (45°C) & Shade Protection */}
              <div>
                <span className="text-[10px] text-gray-500 font-bold block">{lang === 'hi' ? 'छाया / शेड' : 'Shade Canopy'}</span>
                <span className="font-extrabold text-[#202824] text-xs mt-0.5 block">
                  {lang === 'hi' ? 'छायादार' : 'Shaded Bay'}
                </span>
              </div>
            </div>

            {/* WTP ICE-ING ALERT BANNER: Immediate Problem Solver */}
            {activeStation.isBlocked ? (
              <div className="mt-2.5 p-2.5 bg-[#FDEAEA] border border-[#D63031]/40 rounded-2xl space-y-2">
                <div className="flex items-center gap-1.5 text-xs text-[#931718] font-bold">
                  <Ban size={15} className="text-[#D63031] shrink-0" />
                  <span>{lang === 'hi' ? 'चेतावनी: पेट्रोल गाड़ी ने जगह रोकी है' : 'Alert: Bay blocked by petrol car!'}</span>
                </div>
                <button
                  onClick={() => onViewStationDetails(activeStation)}
                  className="w-full py-2.5 bg-[#D63031] text-white rounded-xl text-xs font-black flex items-center justify-center gap-1.5 shadow-sm tap-active"
                >
                  <span>{lang === 'hi' ? 'वैकल्पिक स्टेशन देखें (Gaurav Tower)' : 'Switch to Gaurav Tower (0.6 km) →'}</span>
                </button>
              </div>
            ) : (
              /* Normal 1-Tap CTA Button */
              <div className="mt-3 flex items-center gap-2">
                <button
                  onClick={() => onViewStationDetails(activeStation)}
                  className="flex-1 py-3.5 bg-[#145C43] hover:bg-[#1a7556] active:scale-[0.98] text-white rounded-2xl font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-[#145C43]/20 transition-all tap-active"
                >
                  <span>{lang === 'hi' ? 'यहाँ चार्ज करें' : 'Charge Here'}</span>
                  <ArrowRight size={16} />
                </button>

                <button
                  onClick={() => setShowAllList(true)}
                  className="px-3 py-3.5 bg-[#F8FAF7] hover:bg-gray-100 border border-[#CBD5D0] text-[#202824] rounded-2xl text-xs font-bold shrink-0 tap-active"
                >
                  {lang === 'hi' ? 'अन्य (8)' : 'All (8)'}
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Clean Drawer List for All 8 Hubs */
          <div className="bg-white rounded-3xl p-3 shadow-2xl border border-[#E2E8E4] max-h-[340px] flex flex-col animate-in slide-in-from-bottom-4 duration-150">
            <div className="flex items-center justify-between pb-2 border-b border-gray-100 px-1">
              <span className="font-extrabold text-xs text-[#202824]">
                {lang === 'hi' ? 'जयपुर के सभी चार्जिंग हब' : 'All Jaipur Charging Hubs'}
              </span>
              <button
                onClick={() => setShowAllList(false)}
                className="text-xs font-bold text-[#145C43] hover:underline"
              >
                {lang === 'hi' ? 'बंद करें ✕' : 'Close ✕'}
              </button>
            </div>

            <div className="overflow-y-auto space-y-1.5 py-2">
              {stations.map((st) => (
                <div
                  key={st.id}
                  onClick={() => {
                    onSelectStation(st);
                    setShowAllList(false);
                  }}
                  className={`p-2.5 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                    st.id === activeStation.id
                      ? 'border-[#145C43] bg-[#E8F3EE]'
                      : 'border-gray-100 hover:bg-gray-50'
                  }`}
                >
                  <div className="truncate mr-2">
                    <span className="text-xs font-bold text-[#202824] truncate block">
                      {lang === 'hi' ? st.nameHi : st.nameEn}
                    </span>
                    <span className="text-[10px] text-gray-500">
                      {st.distanceKm} km • {st.availableChargers} {t.available}
                    </span>
                  </div>

                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                    st.isBlocked
                      ? 'bg-[#FCE8E8] text-[#D63031]'
                      : 'bg-[#E8F3EE] text-[#145C43]'
                  }`}>
                    {st.isBlocked ? (lang === 'hi' ? 'अवरुद्ध' : 'Blocked') : (lang === 'hi' ? 'उपलब्ध' : 'Free')}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
