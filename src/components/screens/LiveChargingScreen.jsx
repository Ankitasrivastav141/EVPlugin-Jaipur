import React from 'react';
import { Zap, Sun, Power, Download, CheckCircle2, Clock, ArrowRight, ShieldCheck, FileText } from 'lucide-react';
import { translations } from '../../data/translations';

export function LiveChargingScreen({
  sessionData,
  onStopSession,
  onBackToHome,
  lang,
  highHeatActive
}) {
  const t = translations[lang];

  // Charging animation and live progress simulation
  const [batteryLevel, setBatteryLevel] = React.useState(42);
  const [energyConsumed, setEnergyConsumed] = React.useState(3.1);
  const [elapsedMinutes, setElapsedMinutes] = React.useState(8);
  const [isCharging, setIsCharging] = React.useState(true);
  const [showStopDialog, setShowStopDialog] = React.useState(false);
  const [receiptMode, setReceiptMode] = React.useState(false);
  const [downloadToast, setDownloadToast] = React.useState(false);

  // Live timer tick
  React.useEffect(() => {
    if (!isCharging) return;
    const interval = setInterval(() => {
      setBatteryLevel((prev) => Math.min(prev + 1, 98));
      setEnergyConsumed((prev) => parseFloat((prev + 0.3).toFixed(2)));
      setElapsedMinutes((prev) => prev + 1);
    }, 2500);

    return () => clearInterval(interval);
  }, [isCharging]);

  // Derived metrics
  const chargingSpeedKw = highHeatActive ? 42 : 58;
  const remainingMinutes = Math.max(0, Math.round((80 - batteryLevel) * 0.75 * (highHeatActive ? 1.3 : 1.0)));
  const stationRate = sessionData?.station?.pricePerKwh || 14.0;
  const currentCost = Math.round(energyConsumed * stationRate);
  const ambientTempC = highHeatActive ? 43 : 34;

  const handleConfirmStop = () => {
    setIsCharging(false);
    setShowStopDialog(false);
    setReceiptMode(true);
    onStopSession({
      energyConsumed,
      elapsedMinutes,
      finalBattery: batteryLevel,
      finalCost: currentCost + Math.round(currentCost * 0.05)
    });
  };

  const handleDownload = () => {
    setDownloadToast(true);
    setTimeout(() => setDownloadToast(false), 2500);
  };

  return (
    <div className="flex-1 flex flex-col justify-between h-full px-4 py-2 select-none overflow-hidden">
      {/* 1. Header */}
      <div className="flex items-center justify-between pb-1">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#20A477] animate-pulse"></span>
          <span className="text-xs font-black uppercase tracking-wider text-[#145C43]">
            {receiptMode ? t.receiptTitle : t.liveChargingTitle}
          </span>
        </div>

        <span className="text-[11px] font-bold text-gray-500 bg-white px-2 py-0.5 rounded-full border border-gray-200">
          {sessionData?.pillar?.id || 'Pillar 101'}
        </span>
      </div>

      {downloadToast && (
        <div className="bg-[#145C43] text-white p-2.5 rounded-2xl shadow-lg flex items-center gap-2 text-xs font-semibold animate-in fade-in duration-150">
          <CheckCircle2 size={16} className="text-[#20A477] shrink-0" />
          <span>{lang === 'hi' ? 'रसीद पीडीएफ डाउनलोड हो गई!' : 'Receipt PDF downloaded!'}</span>
        </div>
      )}

      {/* ========================================================
          VIEW 1: LIVE CHARGING WITH THERMAL TRACKER (NO SCROLL)
         ======================================================== */}
      {!receiptMode && (
        <div className="flex-1 flex flex-col justify-between py-1">
          {/* Jaipur Heat-Adjusted Advisory (Case Study Context) */}
          {highHeatActive && (
            <div className="p-2.5 bg-[#FFF3E0] border border-[#E67E22] rounded-2xl flex items-center gap-2 text-xs text-[#8C4600] animate-in fade-in duration-150">
              <Sun size={18} className="text-[#E67E22] shrink-0" />
              <div className="truncate">
                <span className="font-extrabold text-[11px] block truncate">
                  {lang === 'hi' ? '43°C जयपुर गर्मी: सुरक्षित चार्जिंग गति' : '43°C Heat-Adjusted Safe Charging'}
                </span>
                <span className="text-[10px] text-gray-700 block truncate">
                  {lang === 'hi' ? 'बैटरी सुरक्षा के लिए समय समायोजित' : 'Charging speed throttled to protect battery'}
                </span>
              </div>
            </div>
          )}

          {/* Large Minimalist Animated Battery Gauge (Dieter Rams "Less, but better") */}
          <div className="bg-white rounded-3xl p-4 border border-[#E2E8E4] shadow-xs flex flex-col items-center justify-center my-auto">
            <div className="relative w-40 h-40 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="42" fill="none" stroke="#E8ECE9" strokeWidth="8" />
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="#20A477"
                  strokeWidth="8"
                  strokeDasharray="264"
                  strokeDashoffset={264 - (264 * batteryLevel) / 100}
                  strokeLinecap="round"
                  className="transition-all duration-700 ease-out"
                />
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <Zap size={22} className="text-[#20A477] fill-[#20A477] animate-bounce mb-0.5" />
                <span className="text-4xl font-black text-[#202824] leading-none">
                  {batteryLevel}%
                </span>
                <span className="text-[10px] font-bold text-gray-500 mt-1">
                  {t.batteryPercentage}
                </span>
              </div>
            </div>

            <div className="mt-2 text-center text-xs font-bold text-[#145C43]">
              {sessionData?.station ? (lang === 'hi' ? sessionData.station.nameHi : sessionData.station.nameEn) : 'C-Scheme Hub'}
            </div>
          </div>

          {/* Compact 4-Metric Grid */}
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="bg-white p-2.5 rounded-2xl border border-[#E2E8E4]">
              <span className="text-[10px] text-gray-500 font-bold block">{t.energyConsumed}</span>
              <span className="text-base font-black text-[#202824] block">{energyConsumed} kWh</span>
            </div>

            <div className="bg-white p-2.5 rounded-2xl border border-[#E2E8E4]">
              <span className="text-[10px] text-gray-500 font-bold block">{t.chargingSpeedLive}</span>
              <span className="text-base font-black text-[#145C43] block">{chargingSpeedKw} kW DC</span>
            </div>

            <div className="bg-white p-2.5 rounded-2xl border border-[#E2E8E4]">
              <span className="text-[10px] text-gray-500 font-bold block">{t.remainingTime}</span>
              <span className="text-base font-black text-[#202824] block">~{remainingMinutes}m to 80%</span>
            </div>

            <div className="bg-white p-2.5 rounded-2xl border border-[#E2E8E4]">
              <span className="text-[10px] text-gray-500 font-bold block">{t.currentCost}</span>
              <span className="text-base font-black text-[#202824] block">₹{currentCost}.00</span>
            </div>
          </div>

          {/* Stop Charging Button */}
          <button
            onClick={() => setShowStopDialog(true)}
            className="w-full py-3.5 bg-[#D63031] hover:bg-[#b52627] active:scale-[0.98] text-white rounded-2xl font-black text-sm flex items-center justify-center gap-2 shadow-md shadow-[#D63031]/20 transition-all tap-active mt-1"
          >
            <Power size={18} />
            <span>{t.stopCharging}</span>
          </button>
        </div>
      )}

      {/* Stop Charging Modal */}
      {showStopDialog && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-xs bg-white rounded-3xl p-5 shadow-2xl text-center space-y-3 animate-in zoom-in-95">
            <h3 className="text-base font-black text-[#202824]">
              {t.stopConfirmTitle}
            </h3>
            <p className="text-xs text-gray-600">
              {lang === 'hi' ? `वर्तमान बैटरी ${batteryLevel}% है। चार्जिंग रोकें?` : `Battery reached ${batteryLevel}%. Stop session now?`}
            </p>

            <div className="pt-1 space-y-2">
              <button
                onClick={handleConfirmStop}
                className="w-full py-3 bg-[#D63031] text-white rounded-2xl font-bold text-xs shadow-sm"
              >
                {t.confirmStop}
              </button>
              <button
                onClick={() => setShowStopDialog(false)}
                className="w-full py-2 bg-gray-100 text-gray-700 rounded-2xl font-semibold text-xs"
              >
                {t.cancel}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          VIEW 2: FINAL DIGITAL RECEIPT (CLEAN, NO-SCROLL)
         ======================================================== */}
      {receiptMode && (
        <div className="flex-1 flex flex-col justify-between py-1 animate-in fade-in duration-200">
          <div className="text-center py-1">
            <div className="w-12 h-12 bg-[#E8F3EE] rounded-full mx-auto flex items-center justify-center text-[#20A477] mb-1.5 shadow-xs">
              <CheckCircle2 size={28} />
            </div>
            <h2 className="text-lg font-black text-[#202824]">
              {t.receiptTitle}
            </h2>
            <p className="text-[11px] text-gray-500">
              {sessionData?.station ? (lang === 'hi' ? sessionData.station.nameHi : sessionData.station.nameEn) : 'C-Scheme Hub'}
            </p>
          </div>

          {/* Receipt Data Table */}
          <div className="bg-white rounded-3xl p-4 border border-[#E2E8E4] shadow-xs space-y-2 text-xs">
            <div className="flex justify-between py-1 border-b border-gray-100">
              <span className="text-gray-500">{t.receiptEnergy}</span>
              <span className="font-bold text-[#202824]">{energyConsumed} kWh</span>
            </div>

            <div className="flex justify-between py-1 border-b border-gray-100">
              <span className="text-gray-500">{t.receiptDuration}</span>
              <span className="font-bold text-[#202824]">{elapsedMinutes} minutes</span>
            </div>

            <div className="flex justify-between py-1 border-b border-gray-100">
              <span className="text-gray-500">{t.receiptDate}</span>
              <span className="font-bold text-[#202824]">Today, 2:45 PM</span>
            </div>

            <div className="flex justify-between py-1 border-b border-gray-100">
              <span className="text-gray-500">{t.receiptStatus}</span>
              <span className="font-bold text-[#20A477] flex items-center gap-1">
                <CheckCircle2 size={12} />
                {t.paidSuccess}
              </span>
            </div>

            {/* Total Paid */}
            <div className="flex justify-between items-center pt-2">
              <span className="text-sm font-extrabold text-[#202824]">{t.receiptTotal}</span>
              <span className="text-xl font-black text-[#145C43]">
                ₹{currentCost + Math.round(currentCost * 0.05)}.00
              </span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="space-y-2 pt-1">
            <button
              onClick={handleDownload}
              className="w-full py-3 bg-white border border-[#145C43] text-[#145C43] rounded-2xl font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs tap-active"
            >
              <Download size={15} />
              <span>{t.downloadReceipt}</span>
            </button>

            <button
              onClick={onBackToHome}
              className="w-full py-3.5 bg-[#145C43] hover:bg-[#1a7556] text-white rounded-2xl font-black text-sm flex items-center justify-center gap-1.5 shadow-md tap-active"
            >
              <span>{t.doneBackHome}</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
