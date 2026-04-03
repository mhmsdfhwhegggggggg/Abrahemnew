import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useSettings } from '../context/SettingsContext';
import { TrendingUp, Shield, Wallet, Globe, Star, CheckCircle, MessageCircle, Phone, ArrowLeft, Download } from 'lucide-react';

const PAGE_BG = '#030810';
const SECTION_ALT = '#040c1a';
const HERO_BG = '#050e1e';
const CARD_BG = 'rgba(6,16,32,0.92)';
const CARD_BORDER = 'rgba(255,255,255,0.07)';
const TEXT_PRIMARY = '#dde8ff';
const TEXT_MUTED = 'rgba(200,215,245,0.75)';
const TEXT_FAINT = 'rgba(180,200,235,0.5)';
const TABLE_HEADER_BG = 'rgba(93,184,234,0.06)';
const TABLE_ROW_BORDER = 'rgba(255,255,255,0.05)';
const GREEN = '#00e076';
const GOLD = '#d4af37';
const ACCENT = '#5db8ea';

const marketIndices = [
  { name: 'DFM', value: '4,385.65', change: '1.21%', up: true, label: 'سوق دبي' },
  { name: 'ADX', value: '9,712.10', change: '0.91%', up: true, label: 'أبوظبي' },
  { name: 'TASI', value: '11,842.30', change: '1.26%', up: true, label: 'تداول' },
];

const statsData = [
  { value: '+15,800', label: 'مستثمر', sublabel: 'مستثمرين نشطين' },
  { value: '8+', label: 'سنوات', sublabel: 'خبرة' },
  { value: '99.8%', label: 'نسبة النجاح', sublabel: '' },
  { value: '60 يوم', label: 'مدة الاستثمار', sublabel: 'ضمان استرداد' },
];

const whyChooseUs = [
  { icon: <TrendingUp size={24} style={{ color: GREEN }} />, title: 'أرباح يومية مضمونة', desc: 'عوائد يومية ثابتة من ادارة محافظنا الخليجية' },
  { icon: <Shield size={24} style={{ color: ACCENT }} />, title: 'حماية 100% لرأس المال', desc: 'أموالك محمية بالكامل خلال فترة استثمارك دبي' },
  { icon: <Wallet size={24} style={{ color: GREEN }} />, title: 'سحب يومي فوري للأرباح', desc: 'أسرع طريقة لحصولك على أرباحك يومياً بلا تأخير' },
  { icon: <Globe size={24} style={{ color: ACCENT }} />, title: 'خدمة خليجية شاملة', desc: 'باقات للإمارات والكويت وقطر والسعودية' },
];

const initialStocks = [
  { name: 'إعمار العقارية', code: 'EMAAR', price: 8.32, change: 1.71, up: true, volume: '210M' },
  { name: 'بنك دبي الإسلامي', code: 'DIB', price: 6.12, change: -1.29, up: false, volume: '156M' },
  { name: 'ديوا', code: 'DEWA', price: 2.84, change: 1.43, up: true, volume: '92M' },
  { name: 'الإمارات دبي الوطني', code: 'ENBD', price: 19.80, change: 1.54, up: true, volume: '305M' },
  { name: 'بنك أبوظبي الأول', code: 'FAB', price: 16.44, change: -1.36, up: false, volume: '274M' },
  { name: 'أدنوك للتوزيع', code: 'ADNOC', price: 3.92, change: -1.51, up: false, volume: '127M' },
  { name: 'e& الإمارات', code: 'E&', price: 23.10, change: -1.28, up: false, volume: '201M' },
  { name: 'الدار العقارية', code: 'ALDAR', price: 5.77, change: 1.94, up: true, volume: '338M' },
];

const testimonials = [
  { name: 'محمد العمري', country: 'الإمارات', stars: 5, text: '"بدأت بمبلغ 5,000 درهم والآن أستلم 1,650 درهم يومياً"', flag: '🇦🇪' },
  { name: 'عبدالله الرشيد', country: 'السعودية', stars: 5, text: '"الفريق محترف، والأرباح تصل يومياً بدون تأخير. أنصح بها"', flag: '🇸🇦' },
  { name: 'فاطمة المنصور', country: 'الكويت', stars: 5, text: '"أرباح منتظمة والدعم ممتاز. تجربة رائعة جداً"', flag: '🇰🇼' },
];

export default function HomePage() {
  const { settings } = useSettings();
  const [stocksData, setStocksData] = useState(initialStocks);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    });
    const id = setInterval(() => {
      setStocksData(prev => prev.map(s => {
        const delta = (Math.random() - 0.49) * 0.03;
        const newPrice = Math.max(0.01, s.price + delta);
        const newChange = s.change + (Math.random() - 0.49) * 0.02;
        return { ...s, price: newPrice, change: newChange, up: newChange >= 0 };
      }));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const newsMessages = [
    {
      title: '🔔 لا تضيع الوقت💰💰 في الانتظار ✅💎والتفكير',
      content: `مالوقت بين يديك من يديك بقيد
استثمر ما توفر تحت 🔥🔥🔥🔥🔥🔥
يبك اليوم لديك فالصمود للاستثمار به بينما تقدر ونتظر قد يأتي وقت قراراتك ولم يعد لديك المال للدخول معنا لو قد تضيع بك فرصه او يحدث لك أمر طارئ وتريد الكثير من المال وصاحبتك لابيقي. تنبيه الدبارات... ستندم كثيراً لأنك لم تحاول ان تستثمر ملفاتك بالشكل المطلوب

وكلما تقدمت معنا
ستحصل على أفضل
مما كان معك.

رسال للمختص لتقصي عليك تاتي
🔥🔥🔥🔥🔥🔥🔥

اذا كنت مدرك القيمة الوقت هلن تسمح للناس ان يقلبو اعذارك ومعقدات العروض التي بين يديك التي عرضت بنتظرها بقارع الحبر 🔵🔵🟢🔵💰💰💥💥🟢💎🔵🔵💰💰💎🔵💎💎🟢💎🔵🔵
↩️ ${settings.telegramLink}`,
      time: '٣ رمضان ١٤٤٦ هـ'
    },
    {
      title: '⚠️تنبيه ⚡🔥💸💰⭐',
      content: `🔥 شباب المقاعد محدوده
والكتاب سريع لتحقيق الأرباح
يرجو عدم المقارنه فالنتائج ليس لصالحك بالتوفيق للجميع ⭐⭐⭐⭐⭐⭐⭐
↩️ ${settings.telegramLink}`,
      time: '٣ رمضان ١٤٤٦ هـ'
    },
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: PAGE_BG }}>
      {/* Hero Section */}
      <section className="py-10 text-center" style={{ backgroundColor: HERO_BG }}>
        <div className="max-w-4xl mx-auto px-4">
          {/* Logo */}
          <div className="flex justify-center mb-4">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
              style={{
                background: 'linear-gradient(135deg, #d4af37, #a07820)',
                boxShadow: '0 0 30px rgba(212,175,55,0.3)',
              }}
            >
              📈
            </div>
          </div>

          {/* Status Badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-1 rounded-full text-xs mb-5"
            style={{ backgroundColor: `${GREEN}18`, color: GREEN, border: `1px solid ${GREEN}30` }}
          >
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: GREEN }}></span>
            متاح
          </div>

          {/* Title Marquee */}
          <div className="shimmer-text text-xs mb-3 overflow-hidden">
            <div className="whitespace-nowrap">
              +، أسهم DIFC دبـــي SHARES +، المالي +،للاستثمار +، DUBAI +، أسهم DIFC دبـــي SHARES +، المالي +،للاستثمار +، DUBAI
            </div>
          </div>

          {/* Main Title */}
          <h1 className="text-xl md:text-2xl font-black mb-2" style={{ color: TEXT_PRIMARY }}>
            (( شـــركة سوق دبـــي DFM للاستثـــمار))
          </h1>
          <p className="text-xs mb-4" style={{ color: TEXT_MUTED }}>تعد من أفضل الشركات بـ الشرق الأوسط</p>

          {/* Daily Profits */}
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="font-bold text-sm" style={{ color: GREEN }}>أرباح يوميه مضمونه</span>
            <span>🇦🇪 🇸🇦 🇰🇼 🇶🇦</span>
          </div>
          <p className="text-xs mb-8" style={{ color: TEXT_MUTED }}>إستثمار خليجي وعربي</p>

          {/* Market Indices */}
          <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto mb-8">
            {marketIndices.map((index) => (
              <div key={index.name} className="text-center">
                <div className="text-lg md:text-xl font-bold" style={{ color: TEXT_PRIMARY }}>{index.value}</div>
                <div className="text-xs" style={{ color: index.up ? GREEN : '#ff4455' }}>
                  {index.up ? '▲' : '▼'} {index.change}
                </div>
                <div className="text-[11px]" style={{ color: TEXT_FAINT }}>{index.label}</div>
              </div>
            ))}
          </div>

          {/* CTA Text */}
          <p className="text-xs mb-5" style={{ color: TEXT_MUTED }}>استثمر في أسواق الخليج واحصل على أرباح يومية مضمونة</p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-xl mx-auto mb-8">
            <Link
              to="/subscribe"
              className="flex-1 py-3 px-6 rounded-lg font-bold text-base transition-colors flex items-center justify-center gap-2"
              style={{ backgroundColor: GREEN, color: '#fff' }}
            >
              ابدا الاستثمار 📈
            </Link>
            <Link
              to="/packages"
              className="py-3 px-6 rounded-lg font-medium transition-colors"
              style={{ backgroundColor: 'rgba(93,184,234,0.1)', color: ACCENT, border: `1px solid rgba(93,184,234,0.2)` }}
            >
              الباقات
            </Link>
          </div>
          
          {/* PWA Install Button */}
          {deferredPrompt && (
            <div className="flex justify-center max-w-xl mx-auto mb-8 animate-in fade-in slide-in-from-bottom-2">
              <button
                onClick={async () => {
                  deferredPrompt.prompt();
                  const { outcome } = await deferredPrompt.userChoice;
                  if (outcome === 'accepted') setDeferredPrompt(null);
                }}
                className="w-full py-3.5 px-6 rounded-2xl font-bold transition-all shadow-[0_10px_20px_rgba(93,184,234,0.15)] flex items-center justify-center gap-2 border"
                style={{ backgroundColor: 'rgba(93,184,234,0.15)', color: ACCENT, borderColor: 'rgba(93,184,234,0.3)' }}
              >
                تثبيت التطبيق على الشاشة الرئيسية (DIFC) <Download size={18} />
              </button>
            </div>
          )}

          {/* Stats */}
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto rounded-xl p-5"
            style={{ backgroundColor: CARD_BG, border: `1px solid ${CARD_BORDER}` }}
          >
            {statsData.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-xl md:text-2xl font-bold" style={{ color: TEXT_PRIMARY }}>{stat.value}</div>
                <div className="text-xs shimmer-text">{stat.label}</div>
                {stat.sublabel && <div className="text-[10px]" style={{ color: TEXT_FAINT }}>{stat.sublabel}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="py-6 px-4" style={{ backgroundColor: PAGE_BG }}>
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2" style={{ color: TEXT_FAINT }}>
              <MessageCircle size={15} />
            </div>
            <h2 className="font-bold text-sm flex items-center gap-2" style={{ color: TEXT_PRIMARY }}>
              آخر الأخبار والعروض
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: GREEN }}></span>
            </h2>
          </div>

          {newsMessages.map((msg, i) => (
            <div
              key={i}
              className="rounded-xl p-5 mb-3 text-right"
              style={{ backgroundColor: CARD_BG, border: `1px solid ${CARD_BORDER}` }}
            >
              <div className="flex items-start justify-end gap-2 mb-2">
                <h3 className="font-bold text-sm" style={{ color: TEXT_PRIMARY }}>{msg.title}</h3>
                <span style={{ color: TEXT_FAINT }}>🔒</span>
              </div>
              <div className="text-xs leading-relaxed whitespace-pre-line" style={{ color: TEXT_MUTED }}>
                {msg.content}
              </div>
              <div className="text-[10px] mt-2 flex items-center justify-end gap-1" style={{ color: TEXT_FAINT }}>
                <span>👁 {msg.time}</span>
              </div>
            </div>
          ))}

          {/* Business Packages Preview */}
          <div
            className="rounded-xl p-5 mb-3 text-right"
            style={{ backgroundColor: CARD_BG, border: `1px solid ${CARD_BORDER}` }}
          >
            <div className="flex items-start justify-end gap-2 mb-3">
              <h3 className="font-bold text-sm" style={{ color: TEXT_PRIMARY }}>
                🏢 سنعرض لكم باقات فئات رجال الاعمال الممتازه في دوله الامارات 🇦🇪
              </h3>
            </div>
            <div className="text-xs leading-relaxed space-y-1.5" style={{ color: TEXT_MUTED }}>
              <p>🔵 عروض فئات رجال الاعمال في دوله الامارات</p>
              <p>تدفع رأس مال 5000 درهم 💵💵💵💵💵</p>
              <p>الارباح اليوميه 3000 درهم</p>
              <p className="shimmer-text">💵 تدفع رأس مال 10,000 درهم</p>
              <p style={{ color: TEXT_MUTED }}>الارباح اليوميه 6000 درهم</p>
              <p className="shimmer-text">💵 تدفع رأس مال 20,000 درهم</p>
              <p style={{ color: TEXT_MUTED }}>الارباح اليوميه 12,000 درهم 💵💵💵💵</p>
              <p className="shimmer-text">💵 تدفع رأس مال 30,000 درهم</p>
              <p style={{ color: TEXT_MUTED }}>الارباح اليوميه 17,000 درهم 💵💵💵</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stock Market Section */}
      <section className="py-6 px-4" style={{ backgroundColor: SECTION_ALT }}>
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-3">
            <Link to="/markets" className="text-xs" style={{ color: ACCENT }}>الأسواق ←</Link>
            <h2 className="font-bold text-sm" style={{ color: TEXT_PRIMARY }}>سوق دبي المالي</h2>
          </div>

          {/* Market Tabs */}
          <div className="flex gap-2 justify-end mb-3">
            <button className="px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1" style={{ backgroundColor: GREEN, color: '#fff' }}>
              🇦🇪 دبي وأبوظبي
            </button>
            <button className="px-3 py-1.5 rounded-lg text-xs" style={{ backgroundColor: CARD_BG, color: TEXT_MUTED, border: `1px solid ${CARD_BORDER}` }}>
              تداول السعودية
            </button>
            <button className="px-3 py-1.5 rounded-lg text-xs flex items-center gap-1" style={{ backgroundColor: CARD_BG, color: TEXT_MUTED, border: `1px solid ${CARD_BORDER}` }}>
              📊 الرسوم البيانية
            </button>
          </div>

          {/* DFM Index */}
          <div className="flex items-center justify-end gap-4 mb-3 text-xs">
            <span style={{ color: '#ff4455' }}>2 هابط ▼</span>
            <span style={{ color: GREEN }}>6 صاعد ▲</span>
            <span className="font-bold" style={{ color: TEXT_PRIMARY }}>4,385.65 ● DFM</span>
          </div>

          {/* Chart */}
          <div
            className="rounded-xl p-3 mb-4"
            style={{ backgroundColor: CARD_BG, border: `1px solid ${CARD_BORDER}` }}
          >
            <div className="h-32 flex items-end justify-between gap-px px-2">
              {[40, 35, 45, 50, 42, 55, 60, 48, 65, 70, 62, 75, 80, 72, 85, 78, 90, 85, 95, 88].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t"
                  style={{ height: `${h}%`, backgroundColor: `${GREEN}50` }}
                />
              ))}
            </div>
          </div>

          {/* Stocks Table */}
          <div
            className="rounded-2xl overflow-hidden"
            style={{ border: `1px solid ${CARD_BORDER}` }}
          >
            <table className="w-full text-xs">
              <thead>
                <tr style={{ backgroundColor: TABLE_HEADER_BG, borderBottom: `1px solid ${CARD_BORDER}` }}>
                  <th className="py-2 px-3 text-left font-medium" style={{ color: ACCENT }}>الحجم</th>
                  <th className="py-2 px-3 text-left font-medium" style={{ color: ACCENT }}>التغير%</th>
                  <th className="py-2 px-3 text-left font-medium" style={{ color: ACCENT }}>السعر</th>
                  <th className="py-2 px-3 text-right font-medium" style={{ color: ACCENT }}>الشركة</th>
                </tr>
              </thead>
              <tbody style={{ backgroundColor: CARD_BG }}>
                {stocksData.map((stock, i) => (
                  <tr key={i} style={{ borderBottom: `1px solid ${TABLE_ROW_BORDER}` }}>
                    <td className="py-2.5 px-3 text-left" style={{ color: TEXT_FAINT }}>{stock.volume}</td>
                    <td className="py-2.5 px-3 text-left">
                      <span style={{ color: stock.up ? GREEN : '#ff4455' }}>
                        {stock.up ? '▲' : '▼'} {Math.abs(stock.change).toFixed(2)}%
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-left">
                      <span className="font-bold" style={{ color: stock.up ? GREEN : '#ff4455' }}>
                        {stock.price.toFixed(2)}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <div className="font-medium" style={{ color: TEXT_PRIMARY }}>{stock.name}</div>
                      <div className="text-[10px]" style={{ color: TEXT_FAINT }}>{stock.code}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div
              className="flex items-center justify-between px-3 py-2 text-[10px]"
              style={{ backgroundColor: TABLE_HEADER_BG, color: TEXT_FAINT }}
            >
              <span>DFM / ADX + سوق دبي وأبوظبي</span>
              <span>تحديث كل 18 ثانية</span>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-8 px-4" style={{ backgroundColor: PAGE_BG }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="font-bold text-sm text-right mb-5" style={{ color: TEXT_PRIMARY }}>لماذا تختار أسهم دبي؟</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {whyChooseUs.map((item, i) => (
              <div
                key={i}
                className="rounded-xl p-5 text-right"
                style={{ backgroundColor: CARD_BG, border: `1px solid ${CARD_BORDER}` }}
              >
                <div className="flex items-start justify-end gap-3">
                  <div>
                    <h3 className="font-bold text-sm mb-1" style={{ color: TEXT_PRIMARY }}>{item.title}</h3>
                    <p className="text-xs" style={{ color: TEXT_MUTED }}>{item.desc}</p>
                  </div>
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: 'rgba(93,184,234,0.08)', border: `1px solid rgba(93,184,234,0.15)` }}
                  >
                    {item.icon}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Investment Packages Preview */}
      <section className="py-8 px-4" style={{ backgroundColor: SECTION_ALT }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="font-bold text-sm text-right mb-5" style={{ color: TEXT_PRIMARY }}>الباقات الاستثمارية</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* UAE Package */}
            <div
              className="rounded-xl p-5"
              style={{ backgroundColor: CARD_BG, border: `1px solid ${CARD_BORDER}` }}
            >
              <div className="flex items-center justify-end gap-3 mb-4">
                <div>
                  <h3 className="font-bold text-sm" style={{ color: TEXT_PRIMARY }}>الإمارات</h3>
                </div>
                <span className="text-2xl">🇦🇪</span>
              </div>
              <div className="flex justify-between items-center mb-4 text-right">
                <div>
                  <span className="text-[10px]" style={{ color: TEXT_FAINT }}>الربح اليومي</span>
                  <div className="text-2xl font-bold" style={{ color: GREEN }}>AED 1,650</div>
                </div>
                <div>
                  <span className="text-[10px]" style={{ color: TEXT_FAINT }}>رأس المال</span>
                  <div className="text-lg font-bold" style={{ color: TEXT_PRIMARY }}>AED 5,000</div>
                </div>
              </div>
              <Link
                to="/subscribe"
                className="block w-full py-2.5 rounded-lg font-bold text-center text-sm"
                style={{ backgroundColor: GREEN, color: '#fff' }}
              >
                اشترك الآن ←
              </Link>
            </div>

            {/* Kuwait Package */}
            <div
              className="rounded-xl p-5"
              style={{ backgroundColor: CARD_BG, border: `1px solid ${CARD_BORDER}` }}
            >
              <div className="flex items-center justify-end gap-3 mb-4">
                <div>
                  <h3 className="font-bold text-sm" style={{ color: TEXT_PRIMARY }}>الكويت</h3>
                </div>
                <span className="text-2xl">🇰🇼</span>
              </div>
              <div className="flex justify-between items-center mb-4 text-right">
                <div>
                  <span className="text-[10px]" style={{ color: TEXT_FAINT }}>الربح اليومي</span>
                  <div className="text-2xl font-bold" style={{ color: GREEN }}>KWD 210</div>
                </div>
                <div>
                  <span className="text-[10px]" style={{ color: TEXT_FAINT }}>رأس المال</span>
                  <div className="text-lg font-bold" style={{ color: TEXT_PRIMARY }}>KWD 575</div>
                </div>
              </div>
              <Link
                to="/subscribe"
                className="block w-full py-2.5 rounded-lg font-bold text-center text-sm"
                style={{ backgroundColor: GREEN, color: '#fff' }}
              >
                اشترك الآن ←
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-8 px-4" style={{ backgroundColor: PAGE_BG }}>
        <div className="max-w-4xl mx-auto">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="py-5 text-right"
              style={{ borderBottom: `1px solid ${CARD_BORDER}` }}
            >
              <div className="flex items-center justify-end gap-1 mb-2">
                {[...Array(t.stars)].map((_, j) => (
                  <Star key={j} size={14} style={{ color: GOLD, fill: GOLD }} />
                ))}
              </div>
              <div className="flex items-center justify-end gap-3">
                <div>
                  <h4 className="font-bold text-sm" style={{ color: TEXT_PRIMARY }}>{t.name}</h4>
                  <span className="text-xs" style={{ color: TEXT_FAINT }}>{t.country}</span>
                </div>
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-lg"
                  style={{ backgroundColor: CARD_BG, border: `1px solid ${CARD_BORDER}` }}
                >
                  {t.flag}
                </div>
              </div>
              <p className="text-xs mt-2" style={{ color: TEXT_MUTED }}>{t.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-12 px-4 text-center" style={{ backgroundColor: HERO_BG }}>
        <div className="max-w-2xl mx-auto">
          <div
            className="inline-flex items-center gap-2 px-4 py-1 rounded-full text-xs mb-5"
            style={{ backgroundColor: `${GREEN}18`, color: GREEN, border: `1px solid ${GREEN}30` }}
          >
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: GREEN }}></span>
            انضم الآن
          </div>
          <h2 className="text-2xl font-black mb-3" style={{ color: TEXT_PRIMARY }}>انضم إلى +15,800 مستثمر</h2>
          <p className="text-xs mb-5" style={{ color: TEXT_MUTED }}>أرباح يومية مضمونة من أسواق الخليج — مدة 60 يوماً</p>

          <div className="grid grid-cols-2 gap-3 max-w-md mx-auto mb-7 text-xs" style={{ color: TEXT_MUTED }}>
            {[
              'أرباح يومية مضمونة',
              'سحب فوري للأرباح',
              'ضمان رأس المال 100%',
              'دعم على مدار الساعة',
            ].map((item) => (
              <div key={item} className="flex items-center justify-end gap-1.5">
                <span>{item}</span>
                <CheckCircle size={14} style={{ color: GREEN }} />
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/subscribe"
              className="py-3 px-7 rounded-lg font-bold text-base transition-colors flex items-center justify-center gap-2"
              style={{ backgroundColor: GREEN, color: '#fff' }}
            >
              <ArrowLeft size={16} />
              اشترك الآن
            </Link>
            <Link
              to="/contact"
              className="py-3 px-7 rounded-lg font-medium transition-colors"
              style={{ backgroundColor: CARD_BG, color: TEXT_MUTED, border: `1px solid ${CARD_BORDER}` }}
            >
              تواصل معنا
            </Link>
          </div>

          <div className="flex items-center justify-center gap-5 mt-5 text-xs" style={{ color: TEXT_FAINT }}>
            <a href={`https://wa.me/${settings.contactWhatsApp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-white">
              <Phone size={13} />
              {settings.contactWhatsApp}
            </a>
            <a href={settings.telegramLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-white">
              <MessageCircle size={13} />
              {settings.telegramLink.replace('https://t.me/', '@')}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
