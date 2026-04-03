import { Link } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useSettings } from '../context/SettingsContext';

const PAGE_BG = '#030810';
const SECTION_ALT = '#040c1a';
const CARD_BG = 'rgba(6,16,32,0.92)';
const CARD_BORDER = 'rgba(255,255,255,0.07)';
const TEXT_PRIMARY = '#dde8ff';
const TEXT_MUTED = 'rgba(200,215,245,0.75)';
const TEXT_FAINT = 'rgba(180,200,235,0.5)';
const TABLE_HEADER_BG = 'rgba(93,184,234,0.06)';
const TABLE_ROW_BORDER = 'rgba(255,255,255,0.05)';
const GREEN = '#00e076';
const RED = '#ff4455';
const ACCENT = '#5db8ea';
const GOLD = '#d4af37';

interface MarketIndex { name: string; label: string; value: number; change: number; volume: string; }
interface Stock { name: string; code: string; price: number; change: number; volume: string; }

const baseIndices: MarketIndex[] = [
  { name: 'DFM',  label: 'سوق دبي',  value: 4385.65,  change: 1.21,  volume: '83.4k' },
  { name: 'ADX',  label: 'أبوظبي',   value: 9712.10,  change: 0.91,  volume: '87.5k' },
  { name: 'TASI', label: 'تداول',    value: 11842.30, change: 1.26,  volume: '146.2k' },
  { name: 'KSE',  label: 'الكويت',   value: 7656.20,  change: 1.50,  volume: '113.8k' },
];

const dubaiStocks: Stock[] = [
  { name: 'إعمار العقارية', code: 'EMAAR', price: 8.32, change: 1.71, volume: '210M' },
  { name: 'بنك دبي الإسلامي', code: 'DIB', price: 6.12, change: -1.29, volume: '156M' },
  { name: 'ديوا', code: 'DEWA', price: 2.84, change: 1.43, volume: '92M' },
  { name: 'الإمارات دبي الوطني', code: 'ENBD', price: 19.80, change: 1.54, volume: '305M' },
  { name: 'سالك', code: 'SALIK', price: 3.25, change: 0.88, volume: '88M' },
];

const saudiStocks: Stock[] = [
  { name: 'مصرف الراجحي', code: 'ALRAJHI', price: 82.50, change: 1.15, volume: '4.2M' },
  { name: 'أرامكو السعودية', code: 'ARAMCO', price: 28.15, change: 0.45, volume: '15.4M' },
  { name: 'سابك', code: 'SABIC', price: 74.20, change: -0.80, volume: '1.2M' },
  { name: 'إس تي سي', code: 'STC', price: 39.55, change: 1.30, volume: '2.5M' },
  { name: 'الأهلي', code: 'SNB', price: 35.10, change: -0.20, volume: '3.1M' },
];

const generateChartData = (points: number, startVal: number) => {
  let val = startVal;
  return Array.from({ length: points }).map((_, i) => {
    val = val * (1 + (Math.random() - 0.45) * 0.05);
    return { time: `1${Math.floor((i*15)/60)}:${(i*15)%60||'00'}`, value: val };
  });
};

function wiggle(val: number, pct = 0.003): number {
  return val * (1 + (Math.random() - 0.5) * pct);
}

function fmt(v: number, decimals = 2): string {
  return v.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

export default function MarketsPage() {
  const { settings } = useSettings();
  const [indices, setIndices] = useState<MarketIndex[]>(baseIndices);
  const [dStocks, setDStocks] = useState<Stock[]>(dubaiStocks);
  const [sStocks, setSStocks] = useState<Stock[]>(saudiStocks);
  const [activeTab, setActiveTab] = useState<'dubai' | 'saudi' | 'chart'>('dubai');
  const [flash, setFlash] = useState<Record<string, 'up' | 'down' | null>>({});
  const prevDStocks = useRef<Stock[]>(dubaiStocks);
  const prevSStocks = useRef<Stock[]>(saudiStocks);
  
  const [chartData] = useState(() => generateChartData(40, 4380));

  useEffect(() => {
    const interval = setInterval(() => {
      setIndices(prev => prev.map(idx => ({ ...idx, value: wiggle(idx.value, 0.001), change: wiggle(idx.change, 0.05) })));

      setDStocks(prev => {
        const next = prev.map(s => ({ ...s, price: wiggle(s.price, 0.003), change: wiggle(s.change, 0.04) }));
        const newFlash: Record<string, 'up' | 'down' | null> = {};
        next.forEach((s, i) => { if (Math.abs(s.price - prevDStocks.current[i].price) > 0.0001) newFlash[s.code] = s.price > prevDStocks.current[i].price ? 'up' : 'down'; });
        prevDStocks.current = next;
        setFlash(f => ({ ...f, ...newFlash }));
        return next;
      });

      setSStocks(prev => {
        const next = prev.map(s => ({ ...s, price: wiggle(s.price, 0.003), change: wiggle(s.change, 0.04) }));
        const newFlash: Record<string, 'up' | 'down' | null> = {};
        next.forEach((s, i) => { if (Math.abs(s.price - prevSStocks.current[i].price) > 0.0001) newFlash[s.code] = s.price > prevSStocks.current[i].price ? 'up' : 'down'; });
        prevSStocks.current = next;
        setFlash(f => ({ ...f, ...newFlash }));
        return next;
      });

      setTimeout(() => setFlash({}), 600);
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  const activeIndex = activeTab === 'saudi' ? indices.find(i => i.name === 'TASI')! : indices.find(i => i.name === 'DFM')!;
  const currentStocks = activeTab === 'saudi' ? sStocks : dStocks;
  const upCount = currentStocks.filter(s => s.change > 0).length;
  const downCount = currentStocks.filter(s => s.change < 0).length;

  return (
    <div className="min-h-screen pb-10" style={{ backgroundColor: PAGE_BG }}>
      {/* Hero Section */}
      <div className="px-3 pt-4 pb-3" style={{ backgroundColor: SECTION_ALT, borderBottom: `1px solid ${CARD_BORDER}` }}>
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-end gap-2 mb-1.5">
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: GREEN }}></span>
              <span className="text-[11px] font-bold" style={{ color: GREEN }}>بث مباشر</span>
            </div>
          </div>
          <div className="flex items-start justify-between">
            <Link to="/subscribe" className="text-[11px] font-bold px-3 py-1.5 rounded-lg" style={{ backgroundColor: `${GREEN}18`, color: GREEN, border: `1px solid ${GREEN}40` }}>
              استثمر الآن ←
            </Link>
            <div className="text-right">
              <h1 className="text-base font-black shimmer-text">شاشات تداول الأسهم</h1>
              <p className="text-[11px]" style={{ color: TEXT_MUTED }}>سوق دبي المالي وتداول السعودية</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-3 pt-3 pb-2">
        <div className="max-w-5xl mx-auto">
          {/* Main Selectors */}
          <div className="flex gap-2 justify-end mb-4 bg-slate-900/50 p-1.5 rounded-xl" style={{ border: `1px solid ${CARD_BORDER}` }}>
            <button
              onClick={() => setActiveTab('chart')}
              className="px-4 py-2 rounded-lg text-xs font-bold transition-all flex-1 md:flex-none flex justify-center items-center gap-1"
              style={activeTab === 'chart' ? { backgroundColor: '#5db8ea', color: '#000' } : { color: TEXT_MUTED }}
            >
              📊 الرسوم البيانية
            </button>
            <button
              onClick={() => setActiveTab('saudi')}
              className="px-4 py-2 rounded-lg text-xs font-bold transition-all flex-1 md:flex-none"
              style={activeTab === 'saudi' ? { backgroundColor: GREEN, color: '#fff' } : { color: TEXT_MUTED }}
            >
              🇸🇦 تداول السعودية
            </button>
            <button
              onClick={() => setActiveTab('dubai')}
              className="px-4 py-2 rounded-lg text-xs font-bold transition-all flex-1 md:flex-none"
              style={activeTab === 'dubai' ? { backgroundColor: GREEN, color: '#fff' } : { color: TEXT_MUTED }}
            >
              🇦🇪 دبي وأبوظبي
            </button>
          </div>

          {activeTab === 'chart' ? (
            /* --- CHARTS TAB --- */
            <div className="bg-slate-900/40 backdrop-blur-md rounded-3xl p-6 border border-white/5 animate-in fade-in slide-in-from-bottom-4 duration-500">
               <div className="flex justify-between items-start mb-6">
                 <div>
                   <select className="bg-slate-800 text-white rounded-lg px-3 py-1.5 text-xs outline-none border border-white/10">
                     <option>يوم واحد</option>
                     <option>أسبوع</option>
                     <option>شهر</option>
                   </select>
                 </div>
                 <div className="text-right">
                   <h3 className="text-xl font-black text-white">{activeIndex.label}</h3>
                   <div className="flex items-center gap-2 justify-end">
                      <span className="text-emerald-400 font-bold">+{activeIndex.change.toFixed(2)}%</span>
                      <span className="text-white text-lg font-bold">{fmt(activeIndex.value)}</span>
                   </div>
                 </div>
               </div>
               
               <div className="h-[400px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                     <AreaChart data={chartData}>
                        <defs>
                          <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor={ACCENT} stopOpacity={0.4}/>
                            <stop offset="95%" stopColor={ACCENT} stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                        <XAxis dataKey="time" stroke="#64748b" tick={{fontSize: 10}} axisLine={false} tickLine={false} />
                        <YAxis domain={['auto', 'auto']} stroke="#64748b" tick={{fontSize: 10}} axisLine={false} tickLine={false} orientation="right" />
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '1rem', color: '#fff' }}
                          itemStyle={{ color: ACCENT, fontWeight: 'bold' }}
                        />
                        <Area type="monotone" dataKey="value" stroke={ACCENT} strokeWidth={3} fillOpacity={1} fill="url(#chartGradient)" isAnimationActive={false} />
                     </AreaChart>
                  </ResponsiveContainer>
               </div>
            </div>
          ) : (
            /* --- MARKETS TAB (Dubai or Saudi) --- */
            <div className="animate-in fade-in zoom-in-95 duration-300">
              {/* Top Index Summary */}
              <div className="flex items-center justify-end gap-3 mb-4 text-xs rounded-xl p-4" style={{ backgroundColor: CARD_BG, border: `1px solid ${CARD_BORDER}` }}>
                <span style={{ color: RED }}>{downCount} هابط ▼</span>
                <span style={{ color: GREEN }}>{upCount} صاعد ▲</span>
                <span className="rounded px-2 py-0.5 text-[10px]" style={{ backgroundColor: `${activeIndex.change >= 0 ? GREEN : RED}22`, color: activeIndex.change >= 0 ? GREEN : RED }}>
                  [{activeIndex.change >= 0 ? '+' : ''}{activeIndex.change.toFixed(2)}%]
                </span>
                <span className="font-bold text-sm" style={{ color: TEXT_PRIMARY }}>{activeIndex.name} {fmt(activeIndex.value)}</span>
                <span className="text-xl ml-2">{activeTab === 'saudi' ? '🇸🇦' : '🇦🇪'}</span>
              </div>

              {/* Stocks Table */}
              <div className="rounded-2xl overflow-hidden shadow-2xl" style={{ border: `1px solid ${CARD_BORDER}` }}>
                <table className="w-full text-xs">
                  <thead>
                    <tr style={{ backgroundColor: TABLE_HEADER_BG, borderBottom: `1px solid ${TABLE_ROW_BORDER}` }}>
                      <th className="py-3 px-4 text-left font-bold" style={{ color: ACCENT }}>الحجم</th>
                      <th className="py-3 px-4 text-left font-bold" style={{ color: ACCENT }}>التغير%</th>
                      <th className="py-3 px-4 text-left font-bold" style={{ color: ACCENT }}>السعر</th>
                      <th className="py-3 px-4 text-right font-bold" style={{ color: ACCENT }}>الشركة</th>
                    </tr>
                  </thead>
                  <tbody style={{ backgroundColor: CARD_BG }}>
                    {currentStocks.map((stock) => {
                      const f = flash[stock.code];
                      return (
                        <tr
                          key={stock.code}
                          style={{
                            borderBottom: `1px solid ${TABLE_ROW_BORDER}`,
                            backgroundColor: f === 'up' ? 'rgba(0,224,118,0.1)' : f === 'down' ? 'rgba(255,68,85,0.1)' : undefined,
                            transition: 'background-color 0.4s ease',
                          }}
                        >
                          <td className="py-3 px-4 text-left" style={{ color: TEXT_FAINT }}>{stock.volume}</td>
                          <td className="py-3 px-4 text-left">
                            <span className="font-bold tabular-nums" style={{ color: stock.change >= 0 ? GREEN : RED }}>
                              {stock.change >= 0 ? '▲' : '▼'} {Math.abs(stock.change).toFixed(2)}%
                            </span>
                          </td>
                          <td className="py-3 px-4 text-left">
                            <span className="font-black text-sm tabular-nums" style={{ color: stock.change >= 0 ? GREEN : RED }}>
                              {fmt(stock.price)}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <div className="font-bold text-sm" style={{ color: TEXT_PRIMARY }}>{stock.name}</div>
                            <div className="text-[10px] uppercase font-bold tracking-widest mt-0.5" style={{ color: TEXT_FAINT }}>{stock.code}</div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
