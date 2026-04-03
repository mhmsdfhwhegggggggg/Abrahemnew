import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Send, CheckCircle, Smartphone, User, Globe, AlertTriangle } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';

const PAGE_BG = '#030810';
const CARD_BG = 'rgba(6,16,32,0.92)';
const CARD_BORDER = 'rgba(255,255,255,0.07)';
const TEXT_PRIMARY = '#dde8ff';
const TEXT_MUTED = 'rgba(200,215,245,0.75)';
const TEXT_FAINT = 'rgba(180,200,235,0.5)';
const GREEN = '#00e076';

interface PackageData {
  id: number; country: string; flag: string; currency: string;
  capital: string; dailyProfit: string; duration: string; title: string;
}

export default function SubscribePage() {
  const { settings } = useSettings();
  const location = useLocation();
  
  const [packages, setPackages] = useState<PackageData[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    country: 'الإمارات',
    phone: '',
    iban: '',
    package: ''
  });

  useEffect(() => {
    fetch('/api/packages').then(r => r.json()).then((data: any[]) => {
      const formatted = data.map(p => ({
        ...p,
        title: `${p.country} - ${p.capital} (${p.currency})`
      }));
      setPackages(formatted);
      if (formatted.length > 0 && !formData.package) {
        setFormData(prev => ({ ...prev, package: formatted[0].title }));
      }
    }).catch(() => {});
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const preselectedPkg = params.get('pkg');
    if (preselectedPkg) {
      setFormData(prev => ({ ...prev, package: preselectedPkg }));
    }
  }, [location]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await fetch('/api/subscriptions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      // Show success screen
      setSubmitted(true);
      // Automatically redirect to Telegram after 3 seconds
      setTimeout(() => {
        window.open(settings.telegramLink, '_blank');
      }, 3000);
    } catch (err) {
      alert("حدث خطأ أثناء إرسال الطلب، يرجى المحاولة لاحقاً.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = `w-full text-right bg-slate-900 border text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-colors`;

  if (submitted) {
    return (
      <div className="min-h-screen py-10 px-4 flex flex-col items-center justify-center text-center" style={{ backgroundColor: PAGE_BG }}>
        <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mb-6 animate-pulse">
          <CheckCircle size={40} style={{ color: GREEN }} />
        </div>
        <h2 className="text-2xl font-black mb-3" style={{ color: TEXT_PRIMARY }}>تم تسجيل طلبك بنجاح!</h2>
        <p className="text-sm mb-6" style={{ color: TEXT_MUTED }}>
          تم استلام طلب الانضمام وهو الآن قيد المراجعة من قبل الإدارة.
        </p>
        <div className="rounded-xl p-5 mb-6 max-w-sm w-full" style={{ backgroundColor: CARD_BG, border: `1px solid ${CARD_BORDER}` }}>
          <p className="text-xs mb-4" style={{ color: TEXT_FAINT }}>جاري تحويلك إلى تليجرام للتواصل مع قسم التفعيل...</p>
          <a href={settings.telegramLink} target="_blank" rel="noopener noreferrer" className="block w-full py-3 rounded-lg font-bold text-sm bg-blue-500 hover:bg-blue-600 text-white transition-colors">
            فتح تليجرام الآن
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4" style={{ backgroundColor: PAGE_BG }}>
      <div className="max-w-md mx-auto">
        <div className="text-right mb-6">
          <h1 className="text-xl font-black mb-2" style={{ color: TEXT_PRIMARY }}>طلب تسجيل كمستثمر</h1>
          <p className="text-xs" style={{ color: TEXT_MUTED }}>يرجى تعبئة البيانات بدقة لتسريع عملية التفعيل</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700">
            {/* Package Selection */}
            <div className="mb-4 text-right">
              <label className="block text-sm font-bold text-white mb-2">اختر الباقة الاستثمارية</label>
              <select 
                value={formData.package} 
                onChange={(e) => setFormData({...formData, package: e.target.value})}
                className={inputClass}
                style={{ borderColor: CARD_BORDER }}
              >
                {packages.length === 0 ? (
                  <option value="">جاري تحميل الباقات...</option>
                ) : (
                  packages.map((pkg, i) => (
                    <option key={i} value={pkg.title}>{pkg.title}</option>
                  ))
                )}
                {/* Fallback hardcoded if no DB connection or data yet */}
                {packages.length === 0 && (
                  <>
                    <option value="الإمارات - 5,000 درهم">الإمارات - 5,000 درهم</option>
                    <option value="السعودية - 5,000 ريال">السعودية - 5,000 ريال</option>
                  </>
                )}
              </select>
            </div>

            {/* Name */}
            <div className="mb-4 text-right relative">
              <label className="block text-sm font-bold text-white mb-2">الاسم الثنائي</label>
              <div className="relative">
                <input 
                  type="text" 
                  value={formData.name} 
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className={inputClass + ' pr-10'}
                  style={{ borderColor: CARD_BORDER }}
                  placeholder="محمد أحمد"
                  required
                />
                <User size={18} className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-400" />
              </div>
            </div>

            {/* Country */}
            <div className="mb-4 text-right relative">
              <label className="block text-sm font-bold text-white mb-2">الدولة</label>
              <div className="relative">
                <select 
                  value={formData.country} 
                  onChange={(e) => setFormData({...formData, country: e.target.value})}
                  className={inputClass + ' pr-10'}
                  style={{ borderColor: CARD_BORDER }}
                >
                  <option value="الإمارات">الإمارات العربية المتحدة</option>
                  <option value="السعودية">المملكة العربية السعودية</option>
                  <option value="الكويت">الكويت</option>
                  <option value="قطر">قطر</option>
                  <option value="البحرين">البحرين</option>
                  <option value="عمان">عُمان</option>
                  <option value="أخرى">أخرى</option>
                </select>
                <Globe size={18} className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-400" />
              </div>
            </div>

            {/* Phone */}
            <div className="mb-4 text-right relative">
              <label className="block text-sm font-bold text-white mb-2">رقم الهاتف (واتس آب)</label>
              <div className="relative">
                <input 
                  type="tel" 
                  value={formData.phone} 
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className={inputClass + ' pr-10 text-left font-mono'}
                  style={{ borderColor: CARD_BORDER }}
                  placeholder="+971 50 123 4567"
                  dir="ltr"
                  required
                />
                <Smartphone size={18} className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-400" />
              </div>
            </div>

            {/* IBAN */}
            <div className="mb-2 text-right relative">
              <label className="block text-sm font-bold text-white mb-2 flex justify-between items-center">
                <span className="text-[10px] text-gray-500 font-normal">اختياري</span>
                <span>رقم الآيبان (IBAN)</span>
              </label>
              <input 
                type="text" 
                value={formData.iban} 
                onChange={(e) => setFormData({...formData, iban: e.target.value.toUpperCase()})}
                className={inputClass + ' text-left font-mono text-sm uppercase'}
                style={{ borderColor: CARD_BORDER }}
                placeholder="AE123456789012345678901"
                dir="ltr"
              />
            </div>
            
            <div className="mb-4 flex items-start justify-end gap-2 text-right">
              <div className="text-[10px] text-gray-400 flex-1">
                تأكد من إدخال البيانات الصحيحة ليتمكن فريق الدعم من التواصل معك وتفعيل حسابك بسرعة.
              </div>
              <AlertTriangle size={14} className="text-amber-500 flex-shrink-0" />
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 mt-4 transition-colors disabled:opacity-50"
              style={{ backgroundColor: GREEN, color: '#fff' }}
            >
              {isSubmitting ? 'جاري الإرسال...' : (
                <>
                  <Send size={18} /> تأكيد وإرسال
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
