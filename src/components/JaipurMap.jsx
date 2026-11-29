import React from 'react';
import { Navigation, Compass, Layers, ShieldCheck, AlertCircle, Ban, Zap } from 'lucide-react';
import { translations } from '../data/translations';

export function JaipurMap({
  stations,
  selectedStation,
  onSelectStation,
  lang,
  onViewDetails
}) {
  const t = translations[lang];
  const [zoomLevel, setZoomLevel] = React.useState(1);
  const [userLocationCenter, setUserLocationCenter] = React.useState(false);

  // Status badge styling helper
  const getMarkerColor = (station) => {
    if (station.isBlocked) return { bg: '#D63031', border: '#FFFFFF', ring: 'rgba(214, 48, 49, 0.4)' };
    if (station.status === 'available') return { bg: '#20A477', border: '#FFFFFF', ring: 'rgba(32, 164, 119, 0.4)' };
    if (station.status === 'moderate') return { bg: '#E67E22', border: '#FFFFFF', ring: 'rgba(230, 126, 34, 0.4)' };
    if (station.status === 'high') return { bg: '#D63031', border: '#FFFFFF', ring: 'rgba(214, 48, 49, 0.4)' };
    return { bg: '#8E9A94', border: '#FFFFFF', ring: 'rgba(142, 154, 148, 0.4)' };
  };

  const getStatusText = (station) => {
    if (station.isBlocked) return lang === 'hi' ? 'अवरुद्ध!' : 'Blocked!';
    if (station.status === 'available') return lang === 'hi' ? 'उपलब्ध' : 'Available';
    if (station.status === 'moderate') return lang === 'hi' ? 'मध्यम' : 'Moderate';
    if (station.status === 'high') return lang === 'hi' ? 'भीड़' : 'High Rush';
    return lang === 'hi' ? 'ऑफ़लाइन' : 'Offline';
  };

  return (
    <div className="relative w-full h-full bg-[#E8EFEA] overflow-hidden select-none">
      {/* Interactive Map SVG Canvas */}
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full object-cover transition-transform duration-300"
        style={{ transform: `scale(${zoomLevel})` }}
      >
        <defs>
          {/* Subtle grid pattern representing Jaipur street grid */}
          <pattern id="jaipurGrid" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#DDE7E1" strokeWidth="0.4" />
          </pattern>
        </defs>

        {/* Map Background Base */}
        <rect width="100" height="100" fill="#E8EFEA" />
        <rect width="100" height="100" fill="url(#jaipurGrid)" />

        {/* Green Parks & Reserves */}
        {/* Central Park Jaipur */}
        <circle cx="48" cy="45" r="4.5" fill="#C8DEC9" stroke="#AFC8B0" strokeWidth="0.3" />
        <text x="48" y="45.5" fontSize="1.8" fill="#145C43" textAnchor="middle" fontWeight="bold">Central Park</text>

        {/* Ram Niwas Garden / Albert Hall */}
        <ellipse cx="54" cy="38" rx="3.5" ry="2.5" fill="#C8DEC9" />
        <text x="54" y="38.5" fontSize="1.4" fill="#145C43" textAnchor="middle">Ram Niwas</text>

        {/* Major Arterial Roads of Jaipur */}
        {/* MI Road / Ajmer Road */}
        <path d="M 0 32 Q 35 34 50 36 T 100 36" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M 0 32 Q 35 34 50 36 T 100 36" fill="none" stroke="#CBD8D0" strokeWidth="1.2" strokeLinecap="round" />

        {/* JLN Marg (Jawaharlal Nehru Marg: WTP to Albert Hall) */}
        <path d="M 50 36 L 70 70 L 76 85" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M 50 36 L 70 70 L 76 85" fill="none" stroke="#CBD8D0" strokeWidth="1.2" strokeLinecap="round" />

        {/* Tonk Road (Southbound to Chokhi Dhani & Airport) */}
        <path d="M 50 36 L 52 75 L 56 100" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M 50 36 L 52 75 L 56 100" fill="none" stroke="#CBD8D0" strokeWidth="1.2" strokeLinecap="round" />

        {/* Mansarovar Metro Corridor */}
        <path d="M 20 40 L 35 68 L 38 78" fill="none" stroke="#FFFFFF" strokeWidth="2.0" strokeLinecap="round" />
        <path d="M 20 40 L 35 68 L 38 78" fill="none" stroke="#90CAF9" strokeWidth="0.8" strokeDasharray="1,1" />

        {/* Sanganer / Sitapura Bypass */}
        <path d="M 30 75 Q 60 82 85 88" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M 30 75 Q 60 82 85 88" fill="none" stroke="#CBD8D0" strokeWidth="1" />

        {/* Landmarks Labels */}
        <text x="50" y="28" fontSize="2.2" fill="#758A80" textAnchor="middle" fontWeight="bold">OLD WALLED CITY</text>
        <text x="74" y="66" fontSize="1.8" fill="#5A6D64" textAnchor="middle">WTP Mall</text>
        <text x="80" y="86" fontSize="1.8" fill="#5A6D64" textAnchor="middle">✈ Airport T2</text>
        <text x="24" y="34" fontSize="1.8" fill="#5A6D64" textAnchor="middle">Vaishali Nagar</text>
        <text x="32" y="76" fontSize="1.8" fill="#5A6D64" textAnchor="middle">Mansarovar</text>
        <text x="64" y="96" fontSize="1.8" fill="#5A6D64" textAnchor="middle">Sitapura RIICO</text>

        {/* User Current Location Indicator (Simulated near C-Scheme) */}
        <g transform="translate(46, 42)">
          <circle r="3.2" fill="rgba(33, 150, 243, 0.25)" className="animate-ping" />
          <circle r="1.8" fill="#2196F3" stroke="#FFFFFF" strokeWidth="0.5" />
          <text x="0" y="-2.6" fontSize="1.6" fill="#1565C0" textAnchor="middle" fontWeight="bold">
            {lang === 'hi' ? 'आप यहाँ हैं' : 'You are here'}
          </text>
        </g>

        {/* Station Markers */}
        {stations.map((st) => {
          const isSelected = selectedStation?.id === st.id;
          const markerColors = getMarkerColor(st);
          const statusText = getStatusText(st);

          return (
            <g
              key={st.id}
              transform={`translate(${st.coords.x}, ${st.coords.y})`}
              className="cursor-pointer transition-transform hover:scale-110"
              onClick={() => onSelectStation(st)}
            >
              {/* Pulsing ring for selected station */}
              {isSelected && (
                <circle
                  r="5.5"
                  fill="none"
                  stroke={markerColors.bg}
                  strokeWidth="0.8"
                  opacity="0.8"
                  className="animate-ping"
                />
              )}

              {/* Station Pin Icon Body */}
              <circle
                r={isSelected ? "3.2" : "2.6"}
                fill={markerColors.bg}
                stroke={markerColors.border}
                strokeWidth={isSelected ? "0.8" : "0.5"}
                filter="drop-shadow(0px 1px 2px rgba(0,0,0,0.35))"
              />

              {/* Bolt icon inside pin */}
              <path
                d="M -0.4 -1.2 L 0.5 -1.2 L -0.1 0 L 0.6 0 L -0.5 1.4 L -0.2 0.3 L -0.7 0.3 Z"
                fill="#FFFFFF"
              />

              {/* Text Status Badge Pill attached to Pin (Clear Accessibility: No color-only communication!) */}
              <g transform="translate(0, -3.8)">
                <rect
                  x="-7"
                  y="-2.4"
                  width="14"
                  height="3.4"
                  rx="1.7"
                  fill="#FFFFFF"
                  stroke={st.isBlocked ? '#D63031' : '#145C43'}
                  strokeWidth="0.3"
                  filter="drop-shadow(0px 1px 1px rgba(0,0,0,0.2))"
                />
                <circle cx="-5" cy="-0.7" r="0.8" fill={markerColors.bg} />
                <text
                  x="-3.5"
                  y="0"
                  fontSize="1.5"
                  fill="#202824"
                  fontWeight="bold"
                >
                  {statusText}
                </text>
              </g>
            </g>
          );
        })}
      </svg>

      {/* Floating Map Controls - Placed safely below the search bar */}
      <div className="absolute top-28 right-3 flex flex-col gap-1.5 z-10">
        <button
          onClick={() => setZoomLevel((prev) => Math.min(prev + 0.25, 2.0))}
          className="w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center text-[#202824] font-bold text-base hover:bg-gray-50 border border-gray-200 tap-active"
          title="Zoom In"
        >
          +
        </button>
        <button
          onClick={() => setZoomLevel((prev) => Math.max(prev - 0.25, 0.9))}
          className="w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center text-[#202824] font-bold text-base hover:bg-gray-50 border border-gray-200 tap-active"
          title="Zoom Out"
        >
          −
        </button>
        <button
          onClick={() => {
            setZoomLevel(1);
            setUserLocationCenter(true);
            setTimeout(() => setUserLocationCenter(false), 800);
          }}
          className={`w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-gray-50 border border-gray-200 tap-active ${
            userLocationCenter ? 'text-[#2196F3]' : 'text-[#202824]'
          }`}
          title={t.currentLocation}
        >
          <Navigation size={15} className="transform rotate-45 text-[#145C43]" />
        </button>
      </div>

      {/* Map Legend Overlay - Placed cleanly at top-left below search bar */}
      <div className="absolute top-16 left-3 bg-white/95 backdrop-blur-sm rounded-xl px-2.5 py-1.5 shadow-md border border-[#E2E8E4] flex items-center gap-2.5 text-[10px] font-semibold text-[#202824] z-10">
        <div className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-full bg-[#20A477] border border-white"></span>
          <span>{t.available}</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-full bg-[#E67E22] border border-white"></span>
          <span>{t.moderateRush}</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-full bg-[#D63031] border border-white"></span>
          <span>{lang === 'hi' ? 'अवरुद्ध / भीड़' : 'Blocked / Rush'}</span>
        </div>
      </div>
    </div>
  );
}
