import { useSettings } from '../context/SettingsContext';

const PAGE_BG = '#030810';
const CARD_BG = 'rgba(6,16,32,0.92)';
const CARD_BORDER = 'rgba(255,255,255,0.07)';
const TEXT_PRIMARY = '#dde8ff';
const TEXT_MUTED = 'rgba(200,215,245,0.75)';
const TEXT_FAINT = 'rgba(180,200,235,0.5)';
const GREEN = '#00e076';
const GOLD = '#d4af37';

const offersMessages = [
  {
    title: '🔔 لا تضيع الوقت💰💰 في الانتظار ✅💎والتفكير',
    pinned: true,
    content: `مالوقت بين يديك من يديك بقيد
واستثمر ما توفر تحت 🔥🔥🔥🔥🔥🔥
يبك اليوم لديك فالصمود للاستثمار به بينما تقدر ونتظر قد يأتي وقت قراراتك ولم يعد لديك المال للدخول معنا لو قد تضيع بك فرصه او يحدث لك أمر طارئ وتريد الكثير من المال وصاحبتك لابيقي. تنبيه الدبارات... ستندم كثيراً لأنك لم تحاول ان تستثمر ملفاتك بالشكل المطلوب

وكلما تقدمت معنا
ستحصل على أفضل
مما كان معك.

رسال للمختص لتقصي عليك تاتي
🔥🔥🔥🔥🔥🔥🔥

اذا كنت مدرك القيمة الوقت هلن تسمح للناس ان يقلبو اعذارك ومعقدات العروض التي بين يديك التي عرضت بنتظرها بقارع الحبر 🔵🔵🟢🔵💰💰💥💥🟢💎🔵🔵💰💰💎🔵💎💎🟢💎🔵🔵
↩️ http://t.me/BAMBE11`,
    time: '٣ رمضان ١٤٤٦ هـ',
    views: '617'
  },
  {
    title: '⚠️تنبيه ⚡🔥💸💰⭐',
    pinned: false,
    content: `🔥 شباب المقاعد محدوده
والكتاب سريع لتحقيق الأرباح
يرجو عدم المقارنه فالنتائج ليس لصالحك بالتوفيق للجميع ⭐⭐⭐⭐⭐⭐⭐
↩️ http://t.me/BAMBE11`,
    time: '٣ رمضان ١٤٤٦ هـ',
    views: '417'
  },
  {
    title: '🏢 سنعرض لكم باقات فئات رجال الاعمال الممتازه في دوله الامارات 🇦🇪',
    pinned: false,
    content: `🔵 عروض فئات رجال الاعمال في دوله الامارات
تدفع رأس مال 5000 درهم 💵💵💵💵💵
الارباح اليوميه 3000 درهم

💵 تدفع رأس مال 10,000 درهم
الارباح اليوميه 6000 درهم

💵 تدفع رأس مال 20,000 درهم
الارباح اليوميه 12,000 درهم 💵💵💵💵

💵 تدفع رأس مال 30,000 درهم
الارباح اليوميه 17,000 درهم 💵💵💵

💵 تدفع رأس مال 40,000 درهم
الارباح اليوميه 24,000 درهم

💵 تدفع رأس مال 50,000 درهم
الارباح اليوميه 30,000 درهم 💵💵💵💵`,
    time: '٣ رمضان ١٤٤٦ هـ',
    views: '350'
  },
  {
    title: '🏢 سنعرض لكم باقات فئات رجال الأعمال الممتازه في المملكة العربية السعودية 🇸🇦',
    pinned: false,
    content: `🔵 عروض فئات رجال الاعمال في السعودية
تدفع رأس مال 6000 ريال سعودي 🟢💵🟢

💵 الربح اليومي 2800 ريال سعودي
تدفع رأس مال 10,000 ريال سعودي

💵 الارباح اليوميه 5,800 ريال سعودي
تدفع رأس مال 15,000 ريال سعودي`,
    time: '٣ رمضان ١٤٤٦ هـ',
    views: '312'
  },
  {
    title: '🏢 باقات فئات رجال الاعمال في دوله الكويت 🇰🇼',
    pinned: false,
    content: `الحد الأدنى للاشتراك في فئات رجال الاعمال في دولة الكويت 5,000 دينار
للتواصل والاشتراك يرجو المساعده في باقات فئات رجال الاعمال. الممتازه خاصونا عبر التالي 👇
↩️ http://t.me/BAMBE11

تدفع رأس مال 2000 دينار
الارباح اليوميه 1200 دينار

💵 تدفع رأس مال 3000 دينار
الارباح اليوميه 1700 دينار

💵 تدفع رأس مال 5000 دينار
الارباح اليوميه 2300 دينار 💵💵💵💵`,
    time: '٣ رمضان ١٤٤٦ هـ',
    views: '289'
  },
  {
    title: '💚 عندك رأس مال 💵 .. ما عندك رأس مال .. حلمك متنوع تحاري تحقق فيه أحلامك طموحاتك',
    pinned: false,
    content: `لكن تحافظ 💎 المحافظة .. حلمك متنوع تحويه من بنك 💎 و انت من يحدد نسبه أرباحك ❤️ تواصل يا .. 🔥اخ/اختي

للمزيد التفاصيل يمكنك التواصل معنا على
↩️ http://t.me/BAMBE11`,
    time: '٣ رمضان ١٤٤٦ هـ',
    views: '445'
  },
  {
    title: '🟢🔵💚💙🔴🟣💜❤️💖💗💝💘',
    pinned: false,
    content: `يمحرد المصائات ال المجموعه. تحدث معي لبدء الاستثمار

💗💗💗💗💗💗💗💗💗
مرحبا ؟
كيف ؟
كيف أبدأ؟
اريد الاستثمار؟
كيف أبدأ ؟
اريد ان اعرف المزيد ؟
كم شي رسالي؟
اريد الانضمام إلى هذا العمل؟

ارجو ارسال لي رساله على هذه الرابط ادناه
↩️ http://t.me/BAMBE11
✨✨`,
    time: '٣ رمضان ١٤٤٦ هـ',
    views: '523'
  },
];

export default function OffersPage() {
  const { settings } = useSettings();

  const renderContent = (content: string) =>
    content.replace(/https?:\/\/t\.me\/\S+/gi, settings.telegramLink);

  return (
    <div className="min-h-screen py-4 px-3" style={{ backgroundColor: PAGE_BG }}>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-right mb-5">
          <div className="flex items-center gap-2 justify-end mb-1">
            <h1 className="text-base font-black shimmer-text flex items-center gap-2">
              📢 العروض والإعلانات
            </h1>
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: GREEN }}></span>
          </div>
          <p className="text-[11px]" style={{ color: TEXT_MUTED }}>جميع الاعلانات والعروض تظهر هنا تلقائياً</p>
        </div>

        {/* Live status */}
        <div className="flex items-center justify-between mb-4">
          <button className="text-xs flex items-center gap-1" style={{ color: TEXT_FAINT }}>
            🔄 تحديث
          </button>
          <div className="flex items-center gap-2 text-xs">
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: GREEN }}></span>
            <span style={{ color: GREEN }}>مباشر — يتحدث كل 15 ثانية</span>
          </div>
        </div>

        {/* Messages */}
        {offersMessages.map((msg, i) => (
          <div
            key={i}
            className="rounded-xl p-5 mb-3 text-right"
            style={{ backgroundColor: CARD_BG, border: `1px solid ${CARD_BORDER}` }}
          >
            <div className="flex items-start justify-end gap-2 mb-2">
              <h3 className="font-bold text-sm" style={{ color: TEXT_PRIMARY }}>{msg.title}</h3>
              {msg.pinned && <span style={{ color: TEXT_FAINT }}>📌</span>}
              <span style={{ color: TEXT_FAINT }}>🔒</span>
            </div>
            <div className="text-xs leading-relaxed whitespace-pre-line" style={{ color: TEXT_MUTED }}>
              {renderContent(msg.content)}
            </div>
            <div className="text-[10px] mt-2 flex items-center justify-end gap-2" style={{ color: TEXT_FAINT }}>
              <span>👁 {msg.views}</span>
              <span>•</span>
              <span>{msg.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
