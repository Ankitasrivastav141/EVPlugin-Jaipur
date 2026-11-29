import React from 'react';
import { X, Flag, Ban, Wrench, CheckCircle2, Car, AlertTriangle } from 'lucide-react';
import { translations } from '../../data/translations';

export function ReportIssueModal({
  isOpen,
  onClose,
  station,
  lang
}) {
  if (!isOpen || !station) return null;
  const t = translations[lang];

  const [issueType, setIssueType] = React.useState('ice'); // 'ice' | 'broken' | 'blocked_entry'
  const [vehicleNumber, setVehicleNumber] = React.useState('');
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-white rounded-3xl p-5 shadow-2xl space-y-4 animate-in zoom-in-95">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Flag size={20} className="text-[#D63031]" />
            <h3 className="text-base font-black text-[#202824]">
              {t.reportProblem}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-gray-100 text-gray-500"
          >
            <X size={20} />
          </button>
        </div>

        {submitted ? (
          <div className="py-6 text-center space-y-2">
            <CheckCircle2 size={40} className="text-[#20A477] mx-auto" />
            <h4 className="text-base font-bold text-[#202824]">
              {lang === 'hi' ? 'रिपोर्ट दर्ज कर ली गई है' : 'Report Logged Successfully'}
            </h4>
            <p className="text-xs text-gray-500">
              {lang === 'hi'
                ? 'स्टेशन मार्शल को अलर्ट भेज दिया गया है। धन्यवाद!'
                : 'Alert dispatched to Jaipur station marshal. Thank you!'}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <p className="text-xs text-gray-500">
              {lang === 'hi' ? 'स्टेशन: ' : 'Station: '}
              <span className="font-bold text-[#202824]">
                {lang === 'hi' ? station.nameHi : station.nameEn}
              </span>
            </p>

            {/* Issue Selector */}
            <div className="space-y-2 text-xs">
              <label
                onClick={() => setIssueType('ice')}
                className={`p-3 rounded-2xl border-2 flex items-center gap-2.5 cursor-pointer ${
                  issueType === 'ice'
                    ? 'border-[#D63031] bg-[#FDEAEA] text-[#931718]'
                    : 'border-gray-200 hover:bg-gray-50'
                }`}
              >
                <Ban size={18} className="text-[#D63031] shrink-0" />
                <div>
                  <span className="font-bold block">
                    {lang === 'hi' ? 'पेट्रोल/डीजल कार ने जगह घेर रखी है (ICE-ing)' : 'Petrol/Diesel car blocking EV bay (ICE-ing)'}
                  </span>
                  <span className="text-[10px] text-gray-500">Space is occupied by non-EV</span>
                </div>
              </label>

              <label
                onClick={() => setIssueType('broken')}
                className={`p-3 rounded-2xl border-2 flex items-center gap-2.5 cursor-pointer ${
                  issueType === 'broken'
                    ? 'border-[#E67E22] bg-[#FFF3E0] text-[#8C4600]'
                    : 'border-gray-200 hover:bg-gray-50'
                }`}
              >
                <Wrench size={18} className="text-[#E67E22] shrink-0" />
                <div>
                  <span className="font-bold block">
                    {lang === 'hi' ? 'चार्जर गन या केबल खराब है' : 'Charger gun or cable damaged'}
                  </span>
                  <span className="text-[10px] text-gray-500">Plug not locking or screen blank</span>
                </div>
              </label>
            </div>

            {issueType === 'ice' && (
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-gray-600">
                  {lang === 'hi' ? 'अवरोधक गाड़ी का नंबर (वैकल्पिक)' : 'Blocking Vehicle Plate (Optional)'}
                </label>
                <input
                  type="text"
                  placeholder="e.g. RJ 14 TA 8890"
                  value={vehicleNumber}
                  onChange={(e) => setVehicleNumber(e.target.value.toUpperCase())}
                  className="w-full px-3 py-2 bg-[#F8FAF7] border border-gray-300 rounded-xl text-xs font-mono font-bold uppercase outline-none"
                />
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 bg-[#D63031] hover:bg-[#b52627] text-white rounded-2xl font-bold text-xs tap-active shadow-sm"
            >
              {lang === 'hi' ? 'रिपोर्ट सबमिट करें' : 'Submit Problem Report'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
