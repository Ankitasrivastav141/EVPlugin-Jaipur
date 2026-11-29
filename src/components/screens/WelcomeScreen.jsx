import React from 'react';
import { Zap, ShieldCheck, Fingerprint, ArrowRight, CheckCircle2, Phone, KeyRound, Globe } from 'lucide-react';
import { translations } from '../../data/translations';

export function WelcomeScreen({
  lang,
  setLang,
  onLoginComplete
}) {
  const t = translations[lang];
  const [step, setStep] = React.useState('phone'); // 'phone' | 'otp' | 'biometric'
  const [mobileNumber, setMobileNumber] = React.useState('9829012345');
  const [otpCode, setOtpCode] = React.useState('');
  const [otpError, setOtpError] = React.useState('');
  const [biometricEnabled, setBiometricEnabled] = React.useState(false);
  const [isVerifying, setIsVerifying] = React.useState(false);

  const handleSendOtp = (e) => {
    e.preventDefault();
    if (mobileNumber.length >= 10) {
      setStep('otp');
      setOtpCode('1234'); // Pre-fill for instant frictionless demo experience
    }
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (otpCode === '1234' || otpCode.length === 4) {
      setIsVerifying(true);
      setTimeout(() => {
        setIsVerifying(false);
        setStep('biometric');
      }, 500);
    } else {
      setOtpError(lang === 'hi' ? 'कृपया 1234 दर्ज करें' : 'Please enter 1234 (Demo code)');
    }
  };

  const handleBiometricChoice = (enable) => {
    setBiometricEnabled(enable);
    onLoginComplete({
      mobile: mobileNumber,
      biometric: enable
    });
  };

  return (
    <div className="flex-1 flex flex-col justify-between px-5 py-4 overflow-y-auto">
      {/* Top Bar: Language Selector & College Demo Tag */}
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-bold text-[#145C43] bg-[#E8F3EE] px-2.5 py-1 rounded-full uppercase tracking-wider">
          {t.demoTag}
        </span>

        {/* Big accessible Language Switcher */}
        <button
          onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-white border-2 border-[#145C43] text-[#145C43] rounded-full text-xs font-bold shadow-sm tap-active hover:bg-[#E8F3EE] transition-all"
        >
          <Globe size={14} />
          <span>{lang === 'en' ? 'हिंदी में बदलें' : 'Switch to English'}</span>
        </button>
      </div>

      {/* Brand & Hero Identity */}
      <div className="flex flex-col items-center text-center my-auto py-2">
        {/* Logo Emblem: Dieter Rams Minimalist Leaf + Electric Plug */}
        <div className="w-20 h-20 bg-gradient-to-br from-[#145C43] to-[#20A477] rounded-3xl shadow-xl flex items-center justify-center mb-4 ring-4 ring-[#20A477]/20">
          <div className="relative flex items-center justify-center">
            <Zap size={40} className="text-white fill-white" />
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-[#E67E22] rounded-full border-2 border-white"></div>
          </div>
        </div>

        <h1 className="text-2xl font-extrabold text-[#202824] tracking-tight">
          {t.appName}
        </h1>
        <p className="text-base font-semibold text-[#145C43] mt-1">
          {t.tagline}
        </p>
        <p className="text-xs text-[#596560] mt-1 max-w-[280px]">
          {t.taglineSub}
        </p>
      </div>

      {/* Step 1: Mobile Phone Number Input */}
      {step === 'phone' && (
        <form onSubmit={handleSendOtp} className="w-full bg-white rounded-3xl p-5 border border-[#E2E8E4] shadow-sm mb-4">
          <label className="block text-sm font-bold text-[#202824] mb-1.5">
            {t.mobileNumber}
          </label>
          <div className="relative mb-4">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500 font-bold text-base">
              +91
            </div>
            <input
              type="tel"
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
              placeholder={t.mobilePlaceholder}
              className="w-full pl-14 pr-4 py-3.5 bg-[#F8FAF7] border-2 border-[#CBD5D0] focus:border-[#145C43] rounded-2xl text-lg font-semibold text-[#202824] outline-none transition-colors"
              required
              autoFocus
            />
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-[#145C43] hover:bg-[#1a7556] active:scale-[0.98] text-white rounded-2xl font-bold text-base flex items-center justify-center gap-2 shadow-lg shadow-[#145C43]/20 transition-all tap-active"
          >
            <span>{t.sendOtp}</span>
            <ArrowRight size={18} />
          </button>

          <p className="text-center text-[11px] text-[#718079] mt-3">
            {lang === 'hi'
              ? 'आसान डेमो के लिए नंबर पहले से भरा हुआ है'
              : 'Pre-filled demo number for quick evaluation'}
          </p>
        </form>
      )}

      {/* Step 2: OTP Verification Screen */}
      {step === 'otp' && (
        <form onSubmit={handleVerifyOtp} className="w-full bg-white rounded-3xl p-5 border border-[#E2E8E4] shadow-sm mb-4 animate-in fade-in duration-200">
          <div className="flex items-center gap-2 mb-2">
            <KeyRound size={20} className="text-[#145C43]" />
            <h2 className="text-lg font-bold text-[#202824]">
              {t.enterOtp}
            </h2>
          </div>
          <p className="text-xs text-[#596560] mb-3">
            {t.otpSentTo} <span className="font-bold text-[#202824]">+91 {mobileNumber}</span>
          </p>

          <input
            type="text"
            maxLength={4}
            value={otpCode}
            onChange={(e) => {
              setOtpCode(e.target.value);
              setOtpError('');
            }}
            placeholder="1234"
            className="w-full py-3 text-center tracking-[12px] font-mono font-extrabold text-2xl bg-[#F8FAF7] border-2 border-[#145C43] rounded-2xl mb-2 text-[#145C43] outline-none"
            autoFocus
          />

          {otpError && (
            <p className="text-xs text-[#D63031] font-semibold mb-2 text-center">
              {otpError}
            </p>
          )}

          <button
            type="submit"
            disabled={isVerifying}
            className="w-full py-3.5 bg-[#145C43] hover:bg-[#1a7556] active:scale-[0.98] text-white rounded-2xl font-bold text-base flex items-center justify-center gap-2 shadow-md transition-all tap-active"
          >
            {isVerifying ? (
              <span className="animate-pulse">{lang === 'hi' ? 'सत्यापित हो रहा है...' : 'Verifying...'}</span>
            ) : (
              <>
                <CheckCircle2 size={18} />
                <span>{t.verifyAndProceed}</span>
              </>
            )}
          </button>

          <div className="flex items-center justify-between mt-3 text-xs">
            <button
              type="button"
              onClick={() => setStep('phone')}
              className="text-[#596560] hover:underline"
            >
              {lang === 'hi' ? 'नंबर बदलें' : 'Change Number'}
            </button>
            <button
              type="button"
              onClick={() => setOtpCode('1234')}
              className="text-[#145C43] font-bold hover:underline"
            >
              {lang === 'hi' ? 'कोड 1234 भरें' : 'Auto-fill 1234'}
            </button>
          </div>
        </form>
      )}

      {/* Step 3: Optional Biometric Authentication Screen */}
      {step === 'biometric' && (
        <div className="w-full bg-white rounded-3xl p-5 border border-[#E2E8E4] shadow-sm mb-4 text-center animate-in fade-in duration-200">
          <div className="w-16 h-16 bg-[#E8F3EE] rounded-full mx-auto flex items-center justify-center mb-3">
            <Fingerprint size={36} className="text-[#145C43]" />
          </div>

          <h2 className="text-lg font-bold text-[#202824] mb-1">
            {t.biometricTitle}
          </h2>
          <p className="text-xs text-[#596560] mb-4 leading-relaxed px-2">
            {t.biometricDesc}
          </p>

          <div className="space-y-2.5">
            <button
              onClick={() => handleBiometricChoice(true)}
              className="w-full py-3.5 bg-[#145C43] hover:bg-[#1a7556] text-white rounded-2xl font-bold text-sm flex items-center justify-center gap-2 shadow-md tap-active"
            >
              <Fingerprint size={18} />
              <span>{t.biometricBtn}</span>
            </button>

            <button
              onClick={() => handleBiometricChoice(false)}
              className="w-full py-3 bg-transparent text-[#596560] hover:text-[#202824] rounded-2xl font-semibold text-sm tap-active"
            >
              {t.skipForNow}
            </button>
          </div>

          <div className="mt-3 pt-3 border-t border-[#E2E8E4] text-[11px] text-[#718079]">
            <span>{lang === 'hi' ? '✓ बायोमेट्रिक डेटा कभी स्टोर नहीं होता' : '✓ No biometric data is stored'}</span>
          </div>
        </div>
      )}

      {/* Senior Citizen Accessibility Note */}
      <div className="text-center pb-2">
        <p className="text-[11px] text-[#718079]">
          {lang === 'hi'
            ? 'वरिष्ठ नागरिकों के लिए बड़े अक्षर व सरल नियंत्रण'
            : 'Large text & easy touch targets for senior citizens'}
        </p>
      </div>
    </div>
  );
}
