import React from 'react';
import { User, Phone, Car, Globe, Fingerprint, Bell, HelpCircle, LogOut, CheckCircle2, ShieldCheck, ChevronRight } from 'lucide-react';
import { translations } from '../../data/translations';

export function ProfileScreen({
  lang,
  setLang,
  userProfile,
  biometricActive,
  setBiometricActive,
  onOpenBatteryAlert,
  onLogout
}) {
  const t = translations[lang];
  const [callToast, setCallToast] = React.useState(false);

  const handleSimulateCall = () => {
    setCallToast(true);
    setTimeout(() => setCallToast(false), 3000);
  };

  return (
    <div className="flex-1 flex flex-col overflow-y-auto px-4 py-2 space-y-3">
      {/* Header */}
      <div>
        <h1 className="text-xl font-black text-[#202824]">
          {t.profileTitle}
        </h1>
        <p className="text-xs text-[#596560]">
          {lang === 'hi' ? 'खाता विवरण और व्यक्तिगत सेटिंग्स' : 'Account details & personalized settings'}
        </p>
      </div>

      {callToast && (
        <div className="bg-[#145C43] text-white p-3 rounded-2xl shadow-xl flex items-center gap-2 text-xs font-semibold animate-in fade-in duration-150">
          <Phone size={18} className="text-[#20A477] shrink-0" />
          <span>
            {lang === 'hi'
              ? 'जयपुर 24x7 हेल्पलाइन (1800-EV-JAIPUR) से कॉल कनेक्ट हो रहा है...'
              : 'Connecting call to Jaipur 24x7 EV Helpline (1800-EV-JAIPUR)...'}
          </span>
        </div>
      )}

      {/* User Information Card (Senior Citizen: Satish Sharma, 62 yrs) */}
      <div className="bg-white rounded-3xl p-4 border border-[#E2E8E4] shadow-sm flex items-center gap-3">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#145C43] to-[#20A477] text-white flex items-center justify-center font-bold text-xl shadow-md">
          SS
        </div>
        <div className="flex-1">
          <h2 className="text-base font-black text-[#202824] leading-tight">
            {t.nameLabel}
          </h2>
          <p className="text-xs text-[#596560] mt-0.5">
            {t.ageLabel}
          </p>
          <p className="text-xs font-semibold text-[#145C43] mt-0.5">
            {t.phoneLabel}
          </p>
        </div>
      </div>

      {/* Registered Vehicle Card */}
      <div className="bg-white rounded-3xl p-4 border border-[#E2E8E4] shadow-sm space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-extrabold text-gray-500 uppercase tracking-wider">
            {t.vehicleInfo}
          </span>
          <button className="text-[#145C43] font-bold hover:underline">
            {t.changeVehicle}
          </button>
        </div>
        <div className="flex items-center gap-3 p-2.5 bg-[#F8FAF7] rounded-2xl border border-[#E8ECE9]">
          <Car size={24} className="text-[#145C43]" />
          <div>
            <h3 className="text-sm font-bold text-[#202824]">
              Tata Nexon EV Empowered Plus
            </h3>
            <span className="text-xs text-gray-500 font-mono font-bold">
              RJ 14 EC 2024 • 40.5 kWh
            </span>
          </div>
        </div>
      </div>

      {/* Settings List */}
      <div className="bg-white rounded-3xl p-2 border border-[#E2E8E4] shadow-sm space-y-1 text-xs">
        {/* Language Selection */}
        <div className="flex items-center justify-between p-3 rounded-2xl hover:bg-gray-50">
          <div className="flex items-center gap-2.5">
            <Globe size={18} className="text-[#145C43]" />
            <div>
              <span className="font-bold text-[#202824] block">{t.languagePreference}</span>
              <span className="text-[11px] text-gray-500">
                {lang === 'en' ? 'English (Current)' : 'हिंदी (वर्तमान)'}
              </span>
            </div>
          </div>
          <button
            onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
            className="px-3 py-1.5 bg-[#E8F3EE] text-[#145C43] rounded-full font-bold text-xs tap-active border border-[#20A477]/30"
          >
            {lang === 'en' ? 'हिंदी चुनें' : 'Select English'}
          </button>
        </div>

        {/* Biometric Toggle */}
        <div className="flex items-center justify-between p-3 rounded-2xl hover:bg-gray-50 border-t border-gray-100">
          <div className="flex items-center gap-2.5">
            <Fingerprint size={18} className="text-[#145C43]" />
            <div>
              <span className="font-bold text-[#202824] block">{t.biometricSetting}</span>
              <span className="text-[11px] text-gray-500">
                {biometricActive ? t.enabled : t.disabled}
              </span>
            </div>
          </div>
          <button
            onClick={() => setBiometricActive(!biometricActive)}
            className={`w-12 h-6 rounded-full transition-colors relative p-0.5 ${
              biometricActive ? 'bg-[#20A477]' : 'bg-gray-300'
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                biometricActive ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Battery Safety Alert Settings */}
        <div
          onClick={onOpenBatteryAlert}
          className="flex items-center justify-between p-3 rounded-2xl hover:bg-gray-50 border-t border-gray-100 cursor-pointer"
        >
          <div className="flex items-center gap-2.5">
            <Bell size={18} className="text-[#145C43]" />
            <div>
              <span className="font-bold text-[#202824] block">{t.batteryReminderSetting}</span>
              <span className="text-[11px] text-gray-500">
                {lang === 'hi' ? '35% व 30% पर तुरंत चेतावनी (चालू)' : 'Instant alert at 35% & 30% (Active)'}
              </span>
            </div>
          </div>
          <ChevronRight size={18} className="text-gray-400" />
        </div>
      </div>

      {/* 24x7 Helpline Support Card */}
      <div className="bg-[#E8F3EE] rounded-3xl p-4 border border-[#20A477]/30 space-y-2">
        <div className="flex items-center gap-2">
          <HelpCircle size={18} className="text-[#145C43]" />
          <h3 className="text-xs font-black text-[#145C43] uppercase tracking-wider">
            {t.helpSupport}
          </h3>
        </div>
        <p className="text-xs text-[#202824] font-bold">
          {t.helplineNumber}
        </p>
        <p className="text-[11px] text-[#596560]">
          {lang === 'hi'
            ? 'वरिष्ठ नागरिक सहायता एवं जयपुर ईवी चार्जिंग इमरजेंसी टीम 24 घंटे उपलब्ध है।'
            : 'Senior citizen helpline & emergency charging assistance available 24 hours.'}
        </p>
        <button
          onClick={handleSimulateCall}
          className="w-full py-2.5 bg-[#145C43] hover:bg-[#1a7556] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 tap-active shadow-sm"
        >
          <Phone size={14} />
          <span>{t.callHelpline}</span>
        </button>
      </div>

      {/* College Project Credit Footer */}
      <div className="text-center py-2 text-[11px] text-gray-500 space-y-1">
        <p className="font-semibold">{t.collegeProjectNote}</p>
        <button
          onClick={onLogout}
          className="text-[#D63031] font-bold hover:underline inline-flex items-center gap-1 pt-1"
        >
          <LogOut size={13} />
          <span>{t.logout}</span>
        </button>
      </div>
    </div>
  );
}
