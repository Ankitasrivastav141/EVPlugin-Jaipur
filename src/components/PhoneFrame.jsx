import React from 'react';
import { Wifi, Signal, Battery, Smartphone, Maximize2, Minimize2, Languages, Sliders, X, Check, Car, AlertTriangle, QrCode, Sun, WifiOff } from 'lucide-react';

export function PhoneFrame({
  children,
  lang,
  setLang,
  simulatedBattery,
  setSimulatedBattery,
  triggerScenario,
  isNetworkOffline,
  setIsNetworkOffline,
  highHeatActive,
  setHighHeatActive
}) {
  const [frameMode, setFrameMode] = React.useState('phone'); // 'phone' | 'full'
  const [showDemoModal, setShowDemoModal] = React.useState(false);

  // Time display
  const currentTime = "2:45 PM";

  return (
    <div className="w-full flex flex-col items-center justify-center min-h-screen py-2 px-1 select-none">
      {/* Discreet, Elegant Top Controls (Keeps app completely uncluttered) */}
      <header className="w-full max-w-[390px] mb-2 flex items-center justify-between px-2 text-xs text-gray-400">
        <div className="flex items-center gap-2">
          <span className="font-bold text-[#20A477] tracking-tight">EVPlugin Jaipur</span>
          <span className="text-[10px] bg-white/10 text-gray-300 px-2 py-0.5 rounded-full">HSB ED2112</span>
        </div>

        <div className="flex items-center gap-2">
          {/* Quick Language Toggle */}
          <button
            onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
            className="flex items-center gap-1 px-2.5 py-1 bg-[#145C43] hover:bg-[#1a7556] rounded-full text-[11px] font-bold text-white transition-all shadow-sm"
            title="Switch Language"
          >
            <Languages size={12} />
            <span>{lang === 'en' ? 'हिंदी' : 'English'}</span>
          </button>

          {/* Discreet Evaluation Scenarios Drawer Opener */}
          <button
            onClick={() => setShowDemoModal(true)}
            className="flex items-center gap-1 px-2.5 py-1 bg-[#25332E] hover:bg-[#32453e] rounded-full text-[11px] font-semibold text-gray-200 transition-colors"
            title="Open UX Demo Scenarios"
          >
            <Sliders size={12} className="text-[#20A477]" />
            <span>Test Modes</span>
          </button>

          {/* Frame Toggle */}
          <button
            onClick={() => setFrameMode(frameMode === 'phone' ? 'full' : 'phone')}
            className="p-1 text-gray-400 hover:text-white"
            title={frameMode === 'phone' ? 'Expand' : 'Phone Frame'}
          >
            {frameMode === 'phone' ? <Maximize2 size={13} /> : <Minimize2 size={13} />}
          </button>
        </div>
      </header>

      {/* Smartphone Chassis - Exact 390 × 844 px smartphone form factor */}
      <div
        className={`relative transition-all duration-300 flex flex-col overflow-hidden ${
          frameMode === 'phone'
            ? 'w-[390px] h-[min(844px,calc(100vh-52px))] rounded-[44px] border-[8px] border-[#202724] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85)] ring-1 ring-white/10'
            : 'w-full max-w-[420px] h-[min(844px,calc(100vh-52px))] rounded-3xl border-2 border-[#202724] shadow-2xl'
        } bg-[#F8FAF7]`}
      >
        {/* iOS / Android Status Bar (Clean & Integrated) */}
        <div className="absolute top-0 left-0 right-0 z-40 bg-[#F8FAF7]/95 backdrop-blur-md pt-3 pb-1 px-7 flex flex-col items-center pointer-events-none">
          <div className="w-full flex items-center justify-between text-[13px] font-semibold text-[#202824]">
            <span>{currentTime}</span>

            {/* Dynamic Island Pill */}
            {frameMode === 'phone' && (
              <div className="w-24 h-4 bg-black rounded-full flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[#111] mr-1.5"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-[#20A477]"></div>
              </div>
            )}

            <div className="flex items-center gap-1.5 text-[#202824]">
              <Signal size={13} strokeWidth={2.5} />
              {isNetworkOffline ? (
                <WifiOff size={13} strokeWidth={2.5} className="text-[#D63031]" />
              ) : (
                <Wifi size={13} strokeWidth={2.5} />
              )}
              <div className="flex items-center gap-1">
                <span className="text-[11px] font-bold">{simulatedBattery}%</span>
                <div className="w-4 h-2 border border-[#202824] rounded-xs p-[1px] flex items-center">
                  <div
                    className={`h-full rounded-xs transition-all ${
                      simulatedBattery <= 30
                        ? 'bg-[#D63031]'
                        : simulatedBattery <= 35
                        ? 'bg-[#E67E22]'
                        : 'bg-[#20A477]'
                    }`}
                    style={{ width: `${Math.min(100, Math.max(15, simulatedBattery))}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Offline Banner if Simulated Network Loss */}
        {isNetworkOffline && (
          <div className="absolute top-12 left-4 right-4 z-50 bg-[#FFF3E0] border border-[#E67E22] rounded-xl p-2 shadow-lg flex items-center gap-2 text-xs text-[#6B3700] animate-bounce">
            <WifiOff size={15} className="text-[#E67E22] shrink-0" />
            <span className="font-bold text-[11px]">Offline: Showing cached Jaipur hubs (2m ago)</span>
          </div>
        )}

        {/* Smartphone Screen Viewport */}
        <div className="flex-1 flex flex-col pt-10 pb-4 overflow-hidden relative">
          {children}
        </div>

        {/* Bottom Smartphone Home Indicator Bar */}
        <div className="absolute bottom-1 left-0 right-0 flex justify-center pointer-events-none select-none z-40">
          <div className="w-28 h-1 bg-[#202824]/20 rounded-full"></div>
        </div>
      </div>

      {/* Evaluation Test Modes Drawer (Keeps the main app interface 100% clean) */}
      {showDemoModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-[#1E2824] text-white border border-[#2B3833] rounded-3xl p-5 shadow-2xl space-y-3 animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-2 border-b border-[#2B3833]">
              <div className="flex items-center gap-2 font-bold text-sm text-[#20A477]">
                <Sliders size={16} />
                <span>Assignment Demo Scenarios</span>
              </div>
              <button
                onClick={() => setShowDemoModal(false)}
                className="p-1 rounded-full text-gray-400 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <p className="text-xs text-gray-300">
              Quickly trigger specific edge cases requested in the HSB UI/UX assignment:
            </p>

            <div className="space-y-2 text-xs">
              <button
                onClick={() => {
                  triggerScenario('blocked-ice');
                  setShowDemoModal(false);
                }}
                className="w-full p-2.5 bg-[#2C1D1A] hover:bg-[#3D2520] border border-[#D63031]/40 rounded-xl flex items-center justify-between text-left text-[#FFAAA6]"
              >
                <div className="flex items-center gap-2">
                  <Car size={16} className="text-[#D63031]" />
                  <div>
                    <span className="font-bold block">1. Blocked Parking (ICE-ing)</span>
                    <span className="text-[10px] text-gray-400">Petrol car at WTP & Gaurav Tower alternative</span>
                  </div>
                </div>
                <span className="text-[10px] bg-[#D63031] text-white px-2 py-0.5 rounded-full font-bold">Test</span>
              </button>

              <button
                onClick={() => {
                  triggerScenario('qr-fail');
                  setShowDemoModal(false);
                }}
                className="w-full p-2.5 bg-[#192A24] hover:bg-[#20362E] border border-[#20A477]/40 rounded-xl flex items-center justify-between text-left text-[#A3E9D0]"
              >
                <div className="flex items-center gap-2">
                  <QrCode size={16} className="text-[#20A477]" />
                  <div>
                    <span className="font-bold block">2. QR Scan Fail & 1-Tap Fallback</span>
                    <span className="text-[10px] text-gray-400">Basement camera blur to manual code</span>
                  </div>
                </div>
                <span className="text-[10px] bg-[#20A477] text-white px-2 py-0.5 rounded-full font-bold">Test</span>
              </button>

              {/* Battery presets */}
              <div className="p-2.5 bg-[#25332E] rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <Battery size={15} className="text-[#20A477]" />
                  <span className="font-bold">Battery Alerts:</span>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setSimulatedBattery(30)}
                    className={`px-2 py-1 rounded text-[10px] font-bold ${
                      simulatedBattery === 30 ? 'bg-[#D63031] text-white' : 'bg-gray-700 text-gray-300'
                    }`}
                  >
                    30% Critical
                  </button>
                  <button
                    onClick={() => setSimulatedBattery(35)}
                    className={`px-2 py-1 rounded text-[10px] font-bold ${
                      simulatedBattery === 35 ? 'bg-[#E67E22] text-white' : 'bg-gray-700 text-gray-300'
                    }`}
                  >
                    35% Low
                  </button>
                  <button
                    onClick={() => setSimulatedBattery(75)}
                    className={`px-2 py-1 rounded text-[10px] font-bold ${
                      simulatedBattery === 75 ? 'bg-[#20A477] text-white' : 'bg-gray-700 text-gray-300'
                    }`}
                  >
                    75% OK
                  </button>
                </div>
              </div>

              {/* Heat and Network toggles */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setHighHeatActive(!highHeatActive)}
                  className={`p-2 rounded-xl text-center font-bold text-[11px] ${
                    highHeatActive ? 'bg-[#E67E22] text-white' : 'bg-[#25332E] text-gray-300'
                  }`}
                >
                  43°C Heat Alert ({highHeatActive ? 'ON' : 'OFF'})
                </button>
                <button
                  onClick={() => setIsNetworkOffline(!isNetworkOffline)}
                  className={`p-2 rounded-xl text-center font-bold text-[11px] ${
                    isNetworkOffline ? 'bg-[#D63031] text-white' : 'bg-[#25332E] text-gray-300'
                  }`}
                >
                  Offline Mode ({isNetworkOffline ? 'ON' : 'OFF'})
                </button>
              </div>
            </div>

            <button
              onClick={() => setShowDemoModal(false)}
              className="w-full py-2.5 bg-[#145C43] hover:bg-[#1a7556] text-white rounded-xl font-bold text-xs"
            >
              Close & Return to App
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
