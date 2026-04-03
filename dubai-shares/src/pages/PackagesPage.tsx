import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowLeft, Phone, MessageCircle } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';

interface PackageData {
  id: number; country: string; flag: string; currency: string; subtitle: string;
  capital: string; dailyProfit: string; totalReturn: string; duration: string;
  popular: boolean;
}

interface CountryPackages {
  country: string;
  flag: string;
  currency: string;
  subtitle: string;
  packages: PackageData[];
  border: string;
}

const PAGE_BG = '#030810';
const CARD_BG = 'rgba(6,16,32,0.92)';
const CARD_BORDER = 'rgba(255,255,255,0.07)';
const TEXT_PRIMARY = '#dde8ff';
const TEXT_MUTED = 'rgba(200,215,245,0.75)';
const TEXT_FAINT = 'rgba(180,200,235,0.5)';
const GREEN = '#00e076';
const GOLD = '#d4af37';

export default function PackagesPage() {
  const { settings } = useSettings();
  const whatsappNumber = settings.contactWhatsApp.replace(/\D/g, '');
  const [groupedPackages, setGroupedPackages] = useState<CountryPackages[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const res = await fetch('/api/packages');
        if (res.ok) {
          const data: PackageData[] = await res.json();
          // Group by country
          const groups: Record<string, CountryPackages> = {};
          data.forEach(pkg => {
            if (!groups[pkg.country]) {
              groups[pkg.country] = {
                country: pkg.country,
                flag: pkg.flag,
                currency: pkg.currency,
                subtitle: pkg.subtitle,
                packages: [],
                border: '#005500' // Default border
              };
            }
            groups[pkg.country].packages.push(pkg);
          });
          setGroupedPackages(Object.values(groups));
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchPackages();
  }, []);

  return (
    <div className="min-h-screen py-4 px-3" style={{ backgroundColor: PAGE_BG }}>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-4 text-right">
          <div className="flex items-center gap-2 mb-1 justify-end">
            <h1 className="text-base font-black shimmer-text">الباقات الاستثمارية</h1>
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: GREEN }}></span>
          </div>
          <p className="text-[11px]" style={{ color: TEXT_MUTED }}>عوائد يومية - أسواق الإمارات والخليج والدولي</p>
        </div>

        {/* Features */}
        <div className="rounded-xl p-4 mb-6" style={{ backgroundColor: CARD_BG, border: `1px solid ${CARD_BORDER}` }}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs text-right">
            {[
              'أرباح يومية مضمونة', 'دعم 24/7', 'مدة 60 يوم', 'سحب الأرباح يومياً', 'ضمان استرداد رأس المال', 'تقارير يومية'
            ].map((f) => (
              <div key={f} className="flex items-center justify-end gap-1.5">
                <span style={{ color: TEXT_MUTED }}>{f}</span>
                <CheckCircle size={13} style={{ color: GREEN, flexShrink: 0 }} />
              </div>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="text-center py-10" style={{ color: TEXT_MUTED }}>جاري تحميل الباقات...</div>
        ) : groupedPackages.length === 0 ? (
          <div className="text-center py-10" style={{ color: TEXT_MUTED }}>لا توجد باقات متاحة حالياً.</div>
        ) : (
          groupedPackages.map((country) => (
            <div key={country.country} className="mb-10">
              <div className="flex items-center justify-end gap-3 mb-3">
                <div className="text-right">
                  <h2 className="text-sm font-black" style={{ color: TEXT_PRIMARY }}>{country.country}</h2>
                  <p className="text-[10px]" style={{ color: TEXT_FAINT }}>{country.subtitle}</p>
                </div>
                <span className="text-3xl">{country.flag}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
                {country.packages.map((pkg, i) => (
                  <div key={i} className="rounded-xl p-4 relative" style={{ backgroundColor: CARD_BG, border: pkg.popular ? `2px solid ${GREEN}60` : `1px solid ${CARD_BORDER}`, boxShadow: pkg.popular ? `0 0 20px ${GREEN}18` : 'none' }}>
                    {pkg.popular && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] px-2 py-0.5 rounded-full font-bold" style={{ backgroundColor: GREEN, color: '#fff' }}>الأكثر طلباً 🔥</span>
                    )}
                    <div className="text-right mb-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-[10px]" style={{ color: TEXT_FAINT }}>الربح اليومي</span>
                          <div className="text-lg font-bold" style={{ color: GREEN }}>{pkg.dailyProfit}</div>
                          <span className="text-[10px]" style={{ color: GREEN }}>يوم/{pkg.currency}</span>
                        </div>
                        <div>
                          <span className="text-[10px]" style={{ color: TEXT_FAINT }}>رأس المال</span>
                          <div className="text-lg font-bold" style={{ color: TEXT_PRIMARY }}>{pkg.capital}</div>
                          <span className="text-[10px]" style={{ color: TEXT_FAINT }}>{pkg.currency}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right text-[10px] space-y-1 mb-3" style={{ color: TEXT_FAINT }}>
                      <div>خلال {pkg.duration} — {pkg.currency} {pkg.totalReturn} 📈</div>
                      <div>⏰ مدة الاستثمار {pkg.duration}</div>
                    </div>
                    <Link to={`/subscribe?pkg=${encodeURIComponent(pkg.country + ' - ' + pkg.capital)}`} className="flex items-center justify-center gap-1 w-full py-2 rounded-lg font-bold text-center text-xs transition-colors" style={pkg.popular ? { backgroundColor: GREEN, color: '#fff' } : { backgroundColor: 'rgba(93,184,234,0.1)', color: '#5db8ea', border: '1px solid rgba(93,184,234,0.2)' }}>
                      <ArrowLeft size={12} /> اشترك الآن
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}

        {/* Help Section */}
        <div className="rounded-xl p-6 text-center mt-4" style={{ backgroundColor: CARD_BG, border: `1px solid ${CARD_BORDER}` }}>
          <h3 className="font-bold text-sm mb-1" style={{ color: TEXT_PRIMARY }}>هل تحتاج مساعدة في الاختيار؟</h3>
          <p className="text-[11px] mb-4" style={{ color: TEXT_MUTED }}>تواصل مع فريقنا للحصول على نصيحة مجانية</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={settings.telegramLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg font-bold text-sm transition-colors" style={{ backgroundColor: '#0088cc', color: '#fff' }}>
              <MessageCircle size={16} /> تواصل عبر تيليجرام
            </a>
            <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg font-bold text-sm transition-colors" style={{ backgroundColor: GREEN, color: '#fff' }}>
              <Phone size={16} /> تواصل عبر واتساب
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
