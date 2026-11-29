import React from 'react';
import { ArrowLeft, MapPin, Zap, Clock, ShieldCheck, Car, Ban, AlertTriangle, Coffee, Armchair, Sparkles, Navigation, Flag, ArrowRight, Sun, Umbrella, Wifi } from 'lucide-react';
import { translations } from '../../data/translations';

export function StationDetailScreen({
  station,
  allStations,
  onBack,
  onReserveCharger,
  onSelectAlternativeStation,
  onOpenReportModal,
  lang
}) {
  const t = translations[lang];
  const [directionsToast, setDirectionsToast] = React.useState(false);

  const name = lang === 'hi' ? station.nameHi : station.nameEn;
  const area = lang === 'hi' ? station.areaHi : station.areaEn;
  const address = lang === 'hi' ? station.addressHi : station.addressEn;

  // Recommended alternative hub if current hub is blocked
  const alternativeStation = station.suggestedAlternativeId
    ? allStations.find((s) => s.id === station.suggestedAlternativeId)
    : allStations.find((s) => s.id !== station.id && !s.isBlocked && s.status === 'available');

  const handleGetDirections = () => {
    setDirectionsToast(true);
    setTimeout(() => setDirectionsToast(false), 2500);
  };

  return (
    <div className="flex-1 flex flex-col justify-between h-full px-4 py-2 select-none overflow-hidden bg-[#F8FAF7]">
      {/* 1. Header with back button */}
      <div>
        <div className="flex items-center justify-between pb-1.5">
          <button
            onClick={onBack}
            className="p-1 -ml-1 rounded-full hover:bg-gray-200/60 text-[#202824] tap-active flex items-center gap-1 font-bold text-xs"
          >
            <ArrowLeft size={18} />
            <span>{lang === 'hi' ? 'वापस' : 'Back'}</span>
          </button>

          <span className="text-[11px] font-bold text-[#145C43] bg-[#E8F3EE] px-2.5 py-0.5 rounded-full">
            {station.distanceKm} km • {station.chargingSpeed}
          </span>
        </div>

        {/* Station Title */}
        <div className="bg-white rounded-2xl p-3 border border-[#E2E8E4] shadow-xs">
          <h1 className="text-base font-black text-[#202824] leading-snug">
            {name}
          </h1>
          <p className="text-[11px] text-gray-500 mt-0.5 flex items-center gap-1 truncate">
            <MapPin size={12} className="text-[#145C43] shrink-0" />
            <span className="truncate">{address}</span>
          </p>
        </div>
      </div>

      {directionsToast && (
        <div className="bg-[#145C43] text-white p-2.5 rounded-2xl shadow-lg flex items-center gap-2 text-xs font-semibold animate-in fade-in duration-150">
          <Navigation size={16} className="text-[#20A477] shrink-0" />
          <span>{lang === 'hi' ? `रास्ता शुरू: ${name}` : `Navigating to ${name}...`}</span>
        </div>
      )}

      {/* 2. THE 3 CASE STUDY PROBLEM-SOLVERS (Clean, Spacious Gestalt Groups) */}
      <div className="bg-white rounded-3xl p-3.5 border border-[#E2E8E4] shadow-xs space-y-2.5 my-1">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-black text-gray-500 uppercase tracking-wider">
            {lang === 'hi' ? 'लाइव रिलायबिलिटी स्टेटस' : 'Live Reliability Check'}
          </span>
          <span className="text-[10px] font-extrabold text-[#20A477] flex items-center gap-0.5">
            <ShieldCheck size={13} />
            <span>Jaipur Ground Sensors</span>
          </span>
        </div>

        {/* Problem 1: Charger vs Parking (ICE-ing separation) */}
        <div className="grid grid-cols-2 gap-2">
          {/* Charger Status */}
          <div className="p-2.5 bg-[#F8FAF7] border border-[#E8ECE9] rounded-2xl">
            <span className="text-[10px] uppercase font-bold text-gray-500 block">
              1. {t.chargerStatus}
            </span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <Zap size={16} className={station.availableChargers > 0 ? 'text-[#20A477]' : 'text-gray-400'} />
              <span className="text-sm font-black text-[#202824]">
                {station.availableChargers} / {station.totalChargers} {t.available}
              </span>
            </div>
            <span className="text-[10px] text-gray-500 mt-0.5 block truncate">
              {station.chargingSpeed}
            </span>
          </div>

          {/* Parking Status (Solves Petrol Car blocking EV bay) */}
          <div className={`p-2.5 rounded-2xl border ${
            station.isBlocked
              ? 'bg-[#FCE8E8] border-[#D63031] text-[#931718]'
              : 'bg-[#F8FAF7] border-[#E8ECE9] text-[#202824]'
          }`}>
            <span className="text-[10px] uppercase font-bold text-gray-500 block">
              2. {t.parkingStatus}
            </span>
            <div className="flex items-center gap-1.5 mt-0.5">
              {station.isBlocked ? (
                <Ban size={16} className="text-[#D63031] shrink-0" />
              ) : (
                <Car size={16} className="text-[#20A477] shrink-0" />
              )}
              <span className={`text-sm font-black ${station.isBlocked ? 'text-[#D63031]' : 'text-[#145C43]'}`}>
                {station.isBlocked
                  ? (lang === 'hi' ? 'अवरुद्ध!' : 'BLOCKED')
                  : (lang === 'hi' ? 'खाली बे' : 'EMPTY BAY')}
              </span>
            </div>
            <span className="text-[10px] text-gray-500 mt-0.5 block truncate">
              {station.isBlocked
                ? (lang === 'hi' ? 'पेट्रोल कार खड़ी है' : 'Petrol car parked')
                : (lang === 'hi' ? 'सेंसर सत्यापित' : 'Ground sensor verified')}
            </span>
          </div>
        </div>

        {/* Problem 2: Extreme Summer Heat (45°C+) & Shade Protection */}
        <div className="p-2.5 bg-[#FFF9E6] border border-[#E67E22]/30 rounded-2xl flex items-center justify-between text-xs text-[#8C4600]">
          <div className="flex items-center gap-2">
            <Umbrella size={16} className="text-[#E67E22] shrink-0" />
            <div>
              <span className="font-extrabold text-[11px] block">
                {lang === 'hi' ? 'छायादार पार्किंग (45°C गर्मी से बचाव)' : 'Shaded Canopy (45°C Heat Protection)'}
              </span>
              <span className="text-[10px] text-gray-600 block">
                {lang === 'hi' ? 'वातानुकूलित लाउंज व स्वच्छ शौचालय' : 'AC Lounge & clean restrooms available'}
              </span>
            </div>
          </div>
          <span className="text-[10px] font-bold bg-white px-2 py-0.5 rounded-full border border-[#E67E22]/30 shrink-0">
            ₹{station.pricePerKwh}/kWh
          </span>
        </div>

        {/* Problem 3: Mall Basement Connectivity Support (Case Study Issue 3) */}
        <div className="p-2 bg-[#F8FAF7] border border-[#E8ECE9] rounded-2xl flex items-center justify-between text-[11px] text-gray-600">
          <div className="flex items-center gap-1.5">
            <Wifi size={13} className="text-[#145C43]" />
            <span className="font-semibold">
              {lang === 'hi' ? 'बेसमेंट रेडी: बिना इंटरनेट हैंडशेक' : 'Basement Ready: Offline Token Auth'}
            </span>
          </div>
          <span className="text-[10px] text-[#20A477] font-bold">✓ Active</span>
        </div>

        {/* ICE-ING SOLUTION: Re-routing to Gaurav Tower if blocked */}
        {station.isBlocked && alternativeStation && (
          <div className="p-2.5 bg-[#FDEAEA] border-2 border-[#D63031] rounded-2xl space-y-2 animate-in zoom-in-95">
            <div className="flex items-center gap-1.5 text-xs font-black text-[#931718]">
              <AlertTriangle size={15} className="text-[#D63031] shrink-0" />
              <span>{lang === 'hi' ? 'पेट्रोल कार ब्लॉक! दूसरा स्टेशन चुनें:' : 'Bay Blocked! Recommended Alternative:'}</span>
            </div>

            <div className="bg-white p-2 rounded-xl border border-[#D63031]/30 flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold text-[#202824] block">
                  {lang === 'hi' ? alternativeStation.nameHi : alternativeStation.nameEn}
                </span>
                <span className="text-[10px] text-gray-500">
                  {alternativeStation.distanceKm} km • {alternativeStation.availableChargers} Free • Empty Bay
                </span>
              </div>
              <button
                onClick={() => onSelectAlternativeStation(alternativeStation)}
                className="px-3 py-1 bg-[#145C43] hover:bg-[#1a7556] text-white rounded-xl text-xs font-bold shrink-0 tap-active shadow-xs"
              >
                {lang === 'hi' ? 'यहाँ जाएं' : 'Switch'}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 3. Essential Amenities Icons */}
      <div className="bg-white rounded-2xl p-2.5 border border-[#E2E8E4] flex items-center justify-around text-xs text-gray-700">
        <div className="flex items-center gap-1 text-[11px]">
          <Armchair size={13} className="text-[#145C43]" />
          <span>{t.waitingLounge}</span>
        </div>
        <div className="flex items-center gap-1 text-[11px]">
          <Sparkles size={13} className="text-[#145C43]" />
          <span>{t.washroom}</span>
        </div>
        <div className="flex items-center gap-1 text-[11px]">
          <Coffee size={13} className="text-[#145C43]" />
          <span>{t.cafeNearby}</span>
        </div>
      </div>

      {/* 4. Single-Touch Next Action */}
      <div className="space-y-1.5 pt-1">
        <button
          onClick={() => onReserveCharger(station)}
          disabled={station.isBlocked}
          className={`w-full py-4 rounded-2xl font-black text-base flex items-center justify-center gap-2 transition-all shadow-md tap-active ${
            station.isBlocked
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-[#145C43] hover:bg-[#1a7556] text-white shadow-[#145C43]/20'
          }`}
        >
          <Zap size={18} className={station.isBlocked ? '' : 'fill-white'} />
          <span>
            {station.isBlocked
              ? (lang === 'hi' ? 'अवरुद्ध – रिज़र्व नहीं कर सकते' : 'Blocked – Cannot Reserve')
              : t.reserveCharger}
          </span>
          {!station.isBlocked && <ArrowRight size={18} />}
        </button>

        <div className="flex items-center justify-between text-xs px-1">
          <button
            onClick={handleGetDirections}
            className="text-[#145C43] font-bold hover:underline flex items-center gap-1 text-[11px]"
          >
            <Navigation size={12} />
            <span>{t.getDirections}</span>
          </button>

          <button
            onClick={onOpenReportModal}
            className="text-gray-500 hover:text-[#D63031] font-semibold flex items-center gap-1 text-[11px]"
          >
            <Flag size={12} />
            <span>{t.reportProblem}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
