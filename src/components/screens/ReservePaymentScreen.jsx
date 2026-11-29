import React from 'react';
import { ArrowLeft, QrCode, Hash, Flashlight, RefreshCw, CheckCircle2, ShieldCheck, Zap, AlertCircle, CreditCard, Building2, Smartphone, ArrowRight, HelpCircle } from 'lucide-react';
import { translations } from '../../data/translations';

export function ReservePaymentScreen({
  station,
  onBack,
  onPaymentSuccess,
  lang,
  forceQrFail
}) {
  const t = translations[lang];

  // Selected charger pillar
  const [selectedPillar, setSelectedPillar] = React.useState(station.pillars[0] || { id: "JP-CS-01", shortCode: "101" });
  
  // View states: 'checkout' | 'scanner' | 'manual_picker'
  const [viewState, setViewState] = React.useState('checkout');
  const [torchOn, setTorchOn] = React.useState(false);
  const [scanStatus, setScanStatus] = React.useState('scanning'); // 'scanning' | 'failed' | 'success'

  // Payment states
  const [paymentMethod, setPaymentMethod] = React.useState('upi'); // 'upi' | 'card' | 'fleet'
  const [isProcessing, setIsProcessing] = React.useState(false);
  const [hasPaid, setHasPaid] = React.useState(false);

  // Transparent calculation (Case study requirement: eliminate deceptive patterns)
  const estimatedUnits = 22; // kWh
  const baseCost = Math.round(station.pricePerKwh * estimatedUnits);
  const gstCost = Math.round(baseCost * 0.05);
  const totalAmount = baseCost + gstCost;

  // Handle Scanner
  const handleOpenScanner = () => {
    setViewState('scanner');
    setScanStatus('scanning');
    if (forceQrFail) {
      setTimeout(() => setScanStatus('failed'), 1200);
    }
  };

  const handleSimulateScanSuccess = () => {
    setScanStatus('success');
    setTimeout(() => {
      setViewState('checkout');
    }, 500);
  };

  // 1-Tap Checkout Trigger
  const handleConfirmPay = () => {
    if (hasPaid || isProcessing) return;
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      setHasPaid(true);
      onPaymentSuccess({
        station,
        pillar: selectedPillar,
        amount: totalAmount,
        estimatedEnergy: estimatedUnits
      });
    }, 1000);
  };

  return (
    <div className="flex-1 flex flex-col justify-between h-full px-4 py-2 select-none overflow-hidden">
      {/* 1. Header with back button */}
      <div className="flex items-center justify-between pb-1">
        <button
          onClick={viewState === 'checkout' ? onBack : () => setViewState('checkout')}
          className="p-1.5 -ml-1.5 rounded-full hover:bg-gray-100 text-[#202824] tap-active flex items-center gap-1 font-bold text-xs"
        >
          <ArrowLeft size={18} />
          <span>{lang === 'hi' ? 'वापस' : 'Back'}</span>
        </button>

        <span className="text-xs font-bold text-[#145C43] bg-[#E8F3EE] px-2.5 py-0.5 rounded-full truncate max-w-[200px]">
          {lang === 'hi' ? station.nameHi : station.nameEn}
        </span>
      </div>

      {/* ========================================================
          VIEW A: 1-TAP TRANSPARENT CHECKOUT (DEFAULT NO-SCROLL)
         ======================================================== */}
      {viewState === 'checkout' && (
        <div className="flex-1 flex flex-col justify-between py-1">
          {/* Pillar Identification Card */}
          <div className="bg-white rounded-3xl p-3.5 border border-[#E2E8E4] shadow-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black text-gray-500 uppercase tracking-wider">
                {lang === 'hi' ? 'चार्जर पिलर' : 'Charger Pillar'}
              </span>
              <button
                onClick={() => setViewState('manual_picker')}
                className="text-[11px] font-bold text-[#145C43] hover:underline"
              >
                {lang === 'hi' ? 'पिलर बदलें ▾' : 'Change Pillar ▾'}
              </button>
            </div>

            <div className="flex items-center justify-between p-2.5 bg-[#F8FAF7] rounded-2xl border border-[#E8ECE9]">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#E8F3EE] text-[#145C43] flex items-center justify-center font-bold">
                  <Zap size={18} />
                </div>
                <div>
                  <span className="text-sm font-black text-[#202824] block">
                    {selectedPillar.id}
                  </span>
                  <span className="text-[10px] text-gray-500">
                    Slot #{selectedPillar.shortCode} • {station.chargingSpeed}
                  </span>
                </div>
              </div>

              {/* Quick Scan QR button */}
              <button
                onClick={handleOpenScanner}
                className="px-2.5 py-1.5 bg-white border border-[#145C43] text-[#145C43] rounded-xl text-xs font-bold flex items-center gap-1 shadow-2xs tap-active"
                title="Scan QR on pillar"
              >
                <QrCode size={13} />
                <span>{lang === 'hi' ? 'स्कैन' : 'Scan QR'}</span>
              </button>
            </div>
          </div>

          {/* Transparent Cost Breakdown (Eliminating Dark Patterns!) */}
          <div className="bg-white rounded-3xl p-3.5 border border-[#E2E8E4] shadow-xs space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black text-gray-500 uppercase tracking-wider">
                {lang === 'hi' ? 'स्पष्ट बिलिंग सारांश' : 'Transparent Billing'}
              </span>
              <span className="text-[10px] font-extrabold text-[#20A477] flex items-center gap-0.5">
                <ShieldCheck size={13} />
                <span>Zero Hidden Fees</span>
              </span>
            </div>

            <div className="space-y-1.5 py-1 border-y border-gray-100 text-gray-600 text-[11px]">
              <div className="flex justify-between">
                <span>{estimatedUnits} kWh (~80% charge) @ ₹{station.pricePerKwh}</span>
                <span className="font-bold text-[#202824]">₹{baseCost}.00</span>
              </div>
              <div className="flex justify-between">
                <span>GST (5%)</span>
                <span className="font-bold text-[#202824]">₹{gstCost}.00</span>
              </div>
              <div className="text-[10px] text-[#20A477] font-semibold pt-0.5">
                ✓ No ₹1,000 wallet lock-in • ✓ No ₹499 subscription trap
              </div>
            </div>

            {/* Total Payable */}
            <div className="flex justify-between items-center pt-0.5">
              <span className="font-extrabold text-[#202824] text-xs">
                {lang === 'hi' ? 'कुल देय राशि:' : 'Total Payable:'}
              </span>
              <span className="text-xl font-black text-[#145C43]">
                ₹{totalAmount}.00
              </span>
            </div>
          </div>

          {/* Payment Method Selector (1-Tap Selection) */}
          <div className="bg-white rounded-3xl p-3 border border-[#E2E8E4] shadow-xs space-y-1.5">
            <span className="text-[10px] font-black text-gray-500 uppercase tracking-wider block">
              {lang === 'hi' ? 'भुगतान का तरीका' : 'Payment Method'}
            </span>

            <div className="grid grid-cols-3 gap-1.5 text-xs">
              <button
                onClick={() => setPaymentMethod('upi')}
                className={`py-2 px-1 rounded-2xl border text-center font-bold flex flex-col items-center justify-center gap-0.5 transition-all tap-active ${
                  paymentMethod === 'upi'
                    ? 'border-[#145C43] bg-[#E8F3EE] text-[#145C43] shadow-xs'
                    : 'border-gray-200 text-gray-600'
                }`}
              >
                <Smartphone size={16} />
                <span className="text-[10px]">1-Tap UPI</span>
              </button>

              <button
                onClick={() => setPaymentMethod('card')}
                className={`py-2 px-1 rounded-2xl border text-center font-bold flex flex-col items-center justify-center gap-0.5 transition-all tap-active ${
                  paymentMethod === 'card'
                    ? 'border-[#145C43] bg-[#E8F3EE] text-[#145C43] shadow-xs'
                    : 'border-gray-200 text-gray-600'
                }`}
              >
                <CreditCard size={16} />
                <span className="text-[10px]">Card</span>
              </button>

              <button
                onClick={() => setPaymentMethod('fleet')}
                className={`py-2 px-1 rounded-2xl border text-center font-bold flex flex-col items-center justify-center gap-0.5 transition-all tap-active ${
                  paymentMethod === 'fleet'
                    ? 'border-[#145C43] bg-[#E8F3EE] text-[#145C43] shadow-xs'
                    : 'border-gray-200 text-gray-600'
                }`}
              >
                <Building2 size={16} />
                <span className="text-[10px]">Fleet Bill</span>
              </button>
            </div>
          </div>

          {/* Single-Touch Primary Action Button: Pay & Start */}
          <button
            onClick={handleConfirmPay}
            disabled={isProcessing}
            className="w-full py-4 bg-[#145C43] hover:bg-[#1a7556] active:scale-[0.98] text-white rounded-2xl font-black text-base flex items-center justify-center gap-2 shadow-lg shadow-[#145C43]/25 transition-all tap-active mt-1"
          >
            {isProcessing ? (
              <span className="animate-pulse">{lang === 'hi' ? 'सत्यापित हो रहा है...' : 'Connecting to Charger...'}</span>
            ) : (
              <>
                <Zap size={18} className="fill-white" />
                <span>{lang === 'hi' ? `₹${totalAmount} भुगतान करें और चार्ज करें` : `Pay ₹${totalAmount} & Start Charging`}</span>
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </div>
      )}

      {/* ========================================================
          VIEW B: CAMERA SCANNER (SHOWN ONLY WHEN USER CLICKS SCAN)
         ======================================================== */}
      {viewState === 'scanner' && (
        <div className="flex-1 flex flex-col justify-between py-2 animate-in zoom-in-95 duration-150">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#202824]">
              {lang === 'hi' ? 'चार्जर क्यूआर कोड स्कैनर' : 'Scan Charger QR Code'}
            </span>
            <button
              onClick={() => setTorchOn(!torchOn)}
              className={`p-1.5 rounded-xl border text-[11px] font-bold flex items-center gap-1 ${
                torchOn ? 'bg-[#FFE600] text-black border-yellow-400' : 'bg-white text-gray-700'
              }`}
            >
              <Flashlight size={13} />
              <span>{torchOn ? 'Torch ON' : 'Torch'}</span>
            </button>
          </div>

          {/* Viewfinder */}
          <div className="relative w-full h-56 bg-black rounded-3xl overflow-hidden flex flex-col items-center justify-center p-3 shadow-xl">
            <div className={`relative w-40 h-40 border-2 rounded-2xl flex items-center justify-center ${
              scanStatus === 'failed' ? 'border-[#D63031]' : 'border-[#20A477] animate-pulse'
            }`}>
              {scanStatus === 'scanning' && (
                <div className="w-full h-0.5 bg-[#20A477] animate-bounce"></div>
              )}
              {scanStatus === 'failed' && (
                <div className="text-center p-2">
                  <AlertCircle size={28} className="text-[#D63031] mx-auto mb-1" />
                  <span className="text-[10px] text-white font-bold block">
                    {lang === 'hi' ? 'कोड स्कैन नहीं हुआ' : 'Blurry / Failed'}
                  </span>
                </div>
              )}
            </div>
            <p className="text-[11px] text-gray-300 mt-2 text-center">
              {scanStatus === 'failed'
                ? (lang === 'hi' ? 'कम रोशनी या धुंधला स्टीकर' : 'Low light or scratched QR')
                : (lang === 'hi' ? 'पिलर स्टीकर पर कैमरा रखें' : 'Align camera over charger sticker')}
            </p>
          </div>

          {/* Fallback actions if scan fails */}
          {scanStatus === 'failed' ? (
            <div className="bg-[#FFF4E5] border border-[#E67E22] rounded-2xl p-3 space-y-2">
              <span className="text-xs font-bold text-[#8C4600] block">
                {lang === 'hi' ? 'चिंता न करें! सीधे पिलर नंबर चुनें' : 'No problem! Select pillar number directly'}
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => setScanStatus('scanning')}
                  className="flex-1 py-2 bg-white text-gray-700 rounded-xl font-bold text-xs"
                >
                  {lang === 'hi' ? 'फिर से स्कैन' : 'Retry'}
                </button>
                <button
                  onClick={() => setViewState('checkout')}
                  className="flex-1 py-2 bg-[#145C43] text-white rounded-xl font-bold text-xs"
                >
                  {lang === 'hi' ? 'नंबर से जोड़ें' : 'Enter Number'}
                </button>
              </div>
            </div>
          ) : (
            <div className="flex gap-2">
              <button
                onClick={handleSimulateScanSuccess}
                className="flex-1 py-3 bg-[#20A477] text-white rounded-2xl font-bold text-xs shadow-sm"
              >
                {lang === 'hi' ? '✓ सफल स्कैन (डेमो)' : '✓ Scan Success'}
              </button>
              <button
                onClick={() => setScanStatus('failed')}
                className="px-4 py-3 bg-[#D63031] text-white rounded-2xl font-bold text-xs"
              >
                {lang === 'hi' ? 'विफल' : 'Fail'}
              </button>
            </div>
          )}
        </div>
      )}

      {/* ========================================================
          VIEW C: MANUAL PILLAR PICKER (PROGRESSIVE DISCLOSURE)
         ======================================================== */}
      {viewState === 'manual_picker' && (
        <div className="flex-1 flex flex-col justify-between py-2 animate-in zoom-in-95 duration-150">
          <div>
            <h3 className="text-sm font-black text-[#202824]">
              {lang === 'hi' ? 'इस स्टेशन का पिलर चुनें' : 'Select Pillar at this Station'}
            </h3>
            <p className="text-[11px] text-gray-500 mt-0.5">
              {lang === 'hi' ? 'चार्जर पिलर पर लिखे नंबर को टैप करें' : 'Tap the number marked on the charger pillar'}
            </p>

            <div className="grid grid-cols-2 gap-2 mt-3">
              {station.pillars.map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    setSelectedPillar(p);
                    setViewState('checkout');
                  }}
                  className={`p-3 rounded-2xl border text-left transition-all ${
                    p.id === selectedPillar.id
                      ? 'border-[#145C43] bg-[#E8F3EE]'
                      : 'border-gray-200 bg-white hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-black text-xs text-[#145C43]">{p.id}</span>
                    <span className="text-[10px] font-mono bg-white px-1.5 py-0.5 rounded border">
                      #{p.shortCode}
                    </span>
                  </div>
                  <span className="text-[10px] text-gray-500 block mt-1">{p.speed}</span>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => setViewState('checkout')}
            className="w-full py-3 bg-gray-200 text-gray-800 rounded-2xl font-bold text-xs"
          >
            {lang === 'hi' ? 'रद्द करें' : 'Cancel'}
          </button>
        </div>
      )}
    </div>
  );
}
