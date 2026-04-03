import { useState, useEffect } from 'react';
import { 
  TrendingUp, Wallet, FileText, LogOut, Eye, EyeOff, DollarSign, 
  Calendar, BarChart2, CheckCircle, XCircle, ArrowRightLeft, 
  ShieldCheck, History, ArrowUpRight, Download, CreditCard,
  MessageCircle, Info, ExternalLink, RefreshCw, X, Building
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useSettings } from '../context/SettingsContext';

// --- Types ---
interface Investor {
  id: number;
  name: string;
  username: string;
  capital: number;
  currency: string;
  dailyProfit: number;
  profitFee: number;
  totalProfit: number;
  status: 'active' | 'stopped';
  startDate: string;
  country: string;
  phone: string;
  package: string;
  feePaid: boolean;
  withdrawalStatus: 'ready' | 'pending_fee' | 'restricted';
  investorBankName?: string;
  investorIBAN?: string;
  investorCryptoWallet?: string;
}

// --- Utils ---
function buildChartData(inv: Investor) {
  const data = [];
  const start = new Date(inv.startDate);
  for (let i = 0; i < 30; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    data.push({
      day: `${d.getDate()}/${d.getMonth() + 1}`,
      profit: inv.dailyProfit * (i + 1),
      daily: inv.dailyProfit,
    });
  }
  return data;
}

// --- Login Component ---
function InvestorLogin({ onLogin }: { onLogin: (inv: Investor) => void }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const response = await fetch('/api/investors/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      
      if (response.ok) {
        const data = await response.json();
        onLogin(data);
      } else {
        const err = await response.json();
        setError(err.error || 'فشل تسجيل الدخول');
      }
    } catch (err) {
      setError('حدث خطأ في الاتصال بالخادم');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center px-4 relative overflow-hidden" dir="rtl">
      {/* Background Glows */}
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-emerald-600/10 rounded-full blur-[120px]" />

      <div className="bg-slate-900/40 backdrop-blur-xl rounded-[2rem] p-8 w-full max-w-md border border-slate-700/50 shadow-[0_0_50px_rgba(0,0,0,0.5)] z-10 transition-all hover:border-slate-600/50">
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-gradient-to-br from-emerald-400 to-teal-600 rounded-[1.5rem] flex items-center justify-center mx-auto mb-6 text-4xl shadow-[0_10px_30px_rgba(16,185,129,0.3)] rotate-3">📈</div>
          <h1 className="text-white text-3xl font-black tracking-tight">منصة المستثمر</h1>
          <p className="text-slate-400 text-sm mt-2 font-medium">مركز الإمارات المالي العالمي — DIFC</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-slate-300 text-xs font-bold uppercase tracking-widest mr-1">هوية المستثمر</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-slate-800/50 text-white px-5 py-4 rounded-2xl border border-slate-700/50 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all text-right placeholder:text-slate-600"
              placeholder="اسم المستخدم"
            />
          </div>
          <div className="space-y-2">
            <label className="text-slate-300 text-xs font-bold uppercase tracking-widest mr-1">كلمة المرور الآمنة</label>
            <div className="relative">
              <input
                type={showPass ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-800/50 text-white px-5 py-4 rounded-2xl border border-slate-700/50 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all text-right pr-14 placeholder:text-slate-600"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute left-4 top-4 text-slate-500 hover:text-white transition-colors"
              >
                {showPass ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>
          
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-500 text-xs p-3 rounded-xl text-center flex items-center justify-center gap-2">
              <Info size={14} /> {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white py-4 rounded-2xl font-black text-lg shadow-[0_10px_25px_rgba(16,185,129,0.2)] transition-all active:scale-[0.98] disabled:opacity-50 disabled:active:scale-100"
          >
            {loading ? <RefreshCw className="animate-spin mx-auto" size={24} /> : 'دخول للمنصة'}
          </button>
        </form>
      </div>
    </div>
  );
}

// --- Main Page Component ---
export default function InvestorPage() {
  const { settings, convert } = useSettings();
  const [investor, setInvestor] = useState<Investor | null>(null);
  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [withdrawMethod, setWithdrawMethod] = useState<'bank' | 'wallet'>('bank');
  const [pdfMsg, setPdfMsg] = useState(false);

  // New Withdrawal States
  const [useCustomAccount, setUseCustomAccount] = useState(false);
  const [customBankName, setCustomBankName] = useState('');
  const [customIban, setCustomIban] = useState('');
  const [customWallet, setCustomWallet] = useState('');
  const [withdrawAmount, setWithdrawAmount] = useState<string>('');
  const [withdrawAll, setWithdrawAll] = useState(true);

  if (!investor) return <InvestorLogin onLogin={setInvestor} />;

  const chartData = buildChartData(investor);
  const daysElapsed = Math.floor((Date.now() - new Date(investor.startDate).getTime()) / (1000 * 60 * 60 * 24));
  const progressPct = Math.min(100, Math.round((daysElapsed / 60) * 100));
  const totalProfit = investor.totalProfit;

  // Initialize values when opening modal
  const handleOpenWithdraw = () => {
    setWithdrawAmount(totalProfit.toString());
    setWithdrawAll(true);
    setUseCustomAccount(false);
    setCustomBankName(investor.investorBankName || '');
    setCustomIban(investor.investorIBAN || '');
    setCustomWallet(investor.investorCryptoWallet || '');
    setShowWithdrawModal(true);
  };

  const currencies = [
    { code: 'USD', label: 'دولار أمريكي', flag: '🇺🇸' },
    { code: 'SAR', label: 'ريال سعودي', flag: '🇸🇦' },
    { code: 'AED', label: 'درهم إماراتي', flag: '🇦🇪' },
    { code: 'KWD', label: 'دينار كويتي', flag: '🇰🇼' },
    { code: 'QAR', label: 'ريال قطري', flag: '🇶🇦' },
  ];

  return (
    <div className="min-h-screen bg-[#020617] text-white selection:bg-emerald-500/30" dir="rtl">
      {/* Dynamic Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-15%] left-[-10%] w-[60%] h-[60%] bg-blue-600/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-[-15%] right-[-10%] w-[60%] h-[60%] bg-emerald-600/5 rounded-full blur-[150px]" />
      </div>

      <header className="sticky top-0 z-[100] bg-slate-950/60 backdrop-blur-xl border-b border-white/5 px-4 md:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-gradient-to-tr from-emerald-500 to-teal-600 rounded-[0.8rem] flex items-center justify-center shadow-lg text-xl">📈</div>
          <div className="hidden sm:block text-right">
            <h1 className="font-black text-sm text-white">DIFC DUBAI SHARES</h1>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Financial Center Portal</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="text-right hidden xs:block">
            <p className="text-xs text-slate-400 font-bold mb-0.5">{investor.name}</p>
            <div className="flex items-center gap-1 justify-end">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-[10px] text-emerald-500 font-bold">متصل الآن</span>
            </div>
          </div>
          <button 
            onClick={() => setInvestor(null)} 
            className="p-2.5 bg-white/5 hover:bg-red-500/10 border border-white/5 hover:border-red-500/20 text-slate-400 hover:text-red-500 rounded-xl transition-all"
          >
            <LogOut size={20} />
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-4 md:p-8 relative z-10">
        
        <div className="flex flex-col md:flex-row gap-6 mb-8">
          <div className="flex-[2] bg-gradient-to-br from-slate-900 to-slate-950 rounded-[2.5rem] p-8 border border-white/5 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
              <Wallet size={120} />
            </div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-6">
                <span className="bg-emerald-500/10 text-emerald-400 px-4 py-1.5 rounded-full text-xs font-black tracking-widest flex items-center gap-2">
                  <ShieldCheck size={14} /> استثمار مؤمن بالكامل
                </span>
                <p className="text-slate-400 text-xs font-bold">إجمالي صافي الأرباح</p>
              </div>
              <div className="flex items-baseline gap-3 mb-2">
                <h2 className="text-5xl md:text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">
                  {convert(totalProfit, selectedCurrency)}
                </h2>
                <span className="text-xl font-bold text-slate-500 uppercase">{selectedCurrency}</span>
              </div>
              <div className="flex flex-wrap gap-4 mt-6">
                <button 
                  onClick={handleOpenWithdraw}
                  className="bg-emerald-500 hover:bg-emerald-400 text-[#020617] px-8 py-3.5 rounded-2xl font-black transition-all flex items-center gap-2 group/btn"
                >
                  <ArrowUpRight className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" size={20} />
                  سحب الأرباح الآن
                </button>
                <div className="relative">
                  <button
                    onClick={() => { setPdfMsg(true); setTimeout(() => setPdfMsg(false), 4000); }}
                    className="bg-white/5 hover:bg-white/10 text-white px-8 py-3.5 rounded-2xl font-black transition-all flex items-center gap-2"
                  >
                    <Download size={18} />
                    كشف حساب بـ PDF
                  </button>
                  {pdfMsg && (
                    <div className="absolute bottom-full mb-2 right-0 bg-red-500/90 text-white text-xs font-bold px-4 py-2 rounded-xl whitespace-nowrap shadow-xl">
                      ⚠️ هذه العملية غير متاحة حالياً — تواصل مع الإدارة
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 bg-slate-900/40 backdrop-blur-md rounded-[2.5rem] p-6 border border-white/5 flex flex-col gap-3">
             <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-2 mr-2">مركز صرف العملات الدولي</p>
             <div className="grid grid-cols-1 gap-2">
               {currencies.map(c => (
                 <button
                   key={c.code}
                   onClick={() => setSelectedCurrency(c.code)}
                   className={`flex items-center justify-between p-3 rounded-2xl transition-all border ${selectedCurrency === c.code ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-white/5 border-transparent text-slate-400 hover:bg-white/10'}`}
                 >
                   <div className="flex items-center gap-3">
                     <span className="text-xl">{c.flag}</span>
                     <span className="text-sm font-bold">{c.label}</span>
                   </div>
                   <span className="text-xs font-mono font-bold tracking-wider">{c.code}</span>
                 </button>
               ))}
             </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
           {[
             { label: 'رأس المال المودع', value: convert(investor.capital, selectedCurrency), icon: <Wallet size={20} />, color: 'text-blue-400' },
             { label: 'الربح اليومي الحالي', value: convert(investor.dailyProfit, selectedCurrency), icon: <TrendingUp size={20} />, color: 'text-emerald-400' },
             { label: 'رسوم الإدارة', value: `${investor.profitFee}%`, icon: <History size={20} />, color: 'text-amber-400' },
             { label: 'معدل النمو', value: `${((investor.dailyProfit / investor.capital) * 100).toFixed(1)}%`, icon: <BarChart2 size={20} />, color: 'text-purple-400' },
           ].map((stat, i) => (
             <div key={i} className="bg-slate-900/40 backdrop-blur-md border border-white/5 p-5 rounded-3xl group hover:border-white/10 transition-all">
                <div className={`mb-3 ${stat.color}`}>{stat.icon}</div>
                <p className="text-slate-500 text-[10px] font-bold mb-1">{stat.label}</p>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-lg font-black">{stat.value}</span>
                  <span className="text-[10px] text-slate-600 uppercase font-black">{selectedCurrency === 'USD' ? '' : selectedCurrency}</span>
                </div>
             </div>
           ))}
        </div>

        <div className="bg-slate-900/40 backdrop-blur-md rounded-[2.5rem] p-8 border border-white/5 mb-8">
           <div className="flex items-center justify-between mb-8">
              <div className="text-right">
                <h3 className="text-xl font-black">تحليل الأداء التراكمي</h3>
                <p className="text-slate-500 text-xs font-medium">نمو المحفظة الاستثمارية خلال الـ 30 يوماً الماضية</p>
              </div>
              <div className="flex items-center gap-1.5 bg-emerald-500/10 text-emerald-400 px-4 py-2 rounded-2xl text-xs font-black">
                 <ArrowUpRight size={14} /> +{progressPct}% محقق
              </div>
           </div>
           <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                 <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                    <XAxis dataKey="day" stroke="#64748b" tick={{fontSize: 10}} axisLine={false} tickLine={false} />
                    <YAxis stroke="#64748b" tick={{fontSize: 10}} axisLine={false} tickLine={false} hide />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '1rem', color: '#fff' }}
                      itemStyle={{ color: '#10b981', fontWeight: 'bold' }}
                    />
                    <Area type="monotone" dataKey="profit" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorProfit)" />
                 </AreaChart>
              </ResponsiveContainer>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <div className="bg-slate-900/40 backdrop-blur-md rounded-[2.5rem] p-6 border border-white/5">
              <h4 className="font-black text-sm mb-4 flex items-center gap-2">
                 <ShieldCheck size={18} className="text-emerald-400" /> معلومات الحساب والبنك
              </h4>
              <div className="space-y-3">
                 {[
                   { label: 'تاريخ بدء الاستثمار', value: investor.startDate },
                   { label: 'الباقة المختارة', value: investor.package },
                   { label: 'البنك المسجل', value: investor.investorBankName || '—' },
                   { label: 'حالة الرسوم', value: investor.feePaid ? 'تم السداد' : 'قيد السداد', color: investor.feePaid ? 'text-emerald-400' : 'text-amber-400' },
                 ].map((d, i) => (
                   <div key={i} className="flex items-center justify-between p-3 bg-white/5 rounded-2xl">
                      <span className="text-slate-500 text-xs font-bold">{d.label}</span>
                      <span className={`text-sm font-black ${d.color || 'text-white'}`}>{d.value}</span>
                   </div>
                 ))}
              </div>
           </div>

           <div className="bg-slate-900/40 backdrop-blur-md rounded-[2.5rem] p-6 border border-white/5">
              <h4 className="font-black text-sm mb-4 flex items-center gap-2">
                 <History size={18} className="text-blue-400" /> سجل السجلات الأخيرة
              </h4>
              <div className="space-y-3">
                 {[
                   { type: 'إيداع أرباح يومية', date: 'اليوم', amount: convert(investor.dailyProfit, selectedCurrency), status: 'success' },
                   { type: 'إيداع أرباح يومية', date: 'أمس', amount: convert(investor.dailyProfit, selectedCurrency), status: 'success' },
                   { type: 'إيداع أرباح يومية', date: 'منذ يومين', amount: convert(investor.dailyProfit, selectedCurrency), status: 'success' },
                 ].map((h, i) => (
                   <div key={i} className="flex items-center justify-between p-3 bg-white/5 rounded-2xl">
                      <div className="flex items-center gap-3">
                         <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500"><ArrowUpRight size={14} /></div>
                         <div className="text-right">
                            <p className="text-xs font-bold">{h.type}</p>
                            <p className="text-[10px] text-slate-500">{h.date}</p>
                         </div>
                      </div>
                      <span className="text-sm font-black text-emerald-400">+{h.amount}</span>
                   </div>
                 ))}
              </div>
           </div>
        </div>
      </main>

      {/* --- Withdrawal Gated Modal --- */}
      {showWithdrawModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={() => setShowWithdrawModal(false)} />
          <div className="bg-slate-900 border border-slate-700/50 w-full max-w-2xl rounded-[2.5rem] shadow-2xl relative z-10 overflow-hidden max-h-[90vh] overflow-y-auto">
             
             <div className="p-8 border-b border-white/5 flex items-center justify-between bg-slate-800/50">
                <button onClick={() => setShowWithdrawModal(false)} className="bg-white/5 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors"><X size={20} /></button>
                <div className="text-right">
                   <h3 className="text-xl font-black text-white">طلب سحب الأرباح</h3>
                   <p className="text-emerald-400 text-xs font-bold mt-1">بوابة التحويل المباشر الآمنة</p>
                </div>
             </div>

             <div className="p-8 space-y-8 text-right">
                {!investor.feePaid ? (
                  /* --- FEE PAYMENT SCREEN --- */
                  <div className="space-y-6">
                    <div className="bg-amber-500/10 border border-amber-500/30 p-6 rounded-3xl flex items-start gap-4">
                       <Info className="text-amber-500 shrink-0 mt-1" size={24} />
                       <div>
                          <h4 className="text-amber-500 font-black text-sm mb-2">تنبيه: سداد رسوم الخدمة والضرائب مطلوب</h4>
                          <p className="text-amber-500/80 text-xs leading-relaxed font-medium">نظام المنصة يتطلب سداد رسوم التحويل والخدمات الإدارية بقيمة <span className="text-white bg-amber-500/20 px-2 py-0.5 rounded font-black">{settings.globalFeeAmount} {settings.globalFeeCurrency}</span> لتفعيل أمر السحب إلى حسابك.</p>
                       </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                       <div className="bg-slate-800 p-5 rounded-3xl border border-white/5 hover:border-emerald-500/30 transition-all">
                          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3 block">التحويل الرقمي (USDT)</label>
                          <div className="flex items-center gap-3 mb-3">
                             <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center p-2"><img src="https://cryptologos.cc/logos/tether-usdt-logo.png" alt="USDT" className="w-full h-full object-contain" /></div>
                             <span className="font-bold text-sm text-white">Tether TRC20</span>
                          </div>
                          <div className="p-4 bg-slate-900 rounded-xl font-mono text-xs break-all border border-white/5 mb-3 text-white">{settings.adminUsdtWallet}</div>
                          <button className="w-full bg-emerald-500/10 text-emerald-400 py-3 rounded-xl text-xs font-bold transition-all hover:bg-emerald-500/20">نسخ عنوان المحفظة</button>
                       </div>

                       <div className="bg-slate-800 p-5 rounded-3xl border border-white/5 hover:border-amber-500/30 transition-all">
                          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3 block">الحساب البنكي المعتمد</label>
                          <div className="flex items-center gap-3 mb-3">
                             <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center"><Building size={20} className="text-blue-900" /></div>
                             <span className="font-bold text-sm text-white">حساب المنصة البنكي</span>
                          </div>
                          <div className="p-4 bg-slate-900 rounded-xl border border-white/5 mb-3">
                             <p className="text-white text-xs font-mono font-bold leading-relaxed">{settings.adminBankDetails}</p>
                          </div>
                          <button className="w-full bg-amber-500/10 text-amber-500 py-3 rounded-xl text-xs font-bold transition-all hover:bg-amber-500/20">تأكيد واختيار</button>
                       </div>
                    </div>

                    <div className="text-center pt-4 border-t border-white/5">
                       <p className="text-slate-400 text-xs mb-4">بعد السداد، يرجى إرسال الإيصال لخدمة العملاء لتفعيل السحب فوراً</p>
                       <a 
                        href={settings.telegramLink} 
                        target="_blank" 
                        className="inline-flex items-center gap-2 bg-[#0088cc] hover:bg-[#0077bb] px-10 py-4 rounded-2xl font-black text-sm transition-all shadow-lg text-white"
                       >
                         <MessageCircle size={18} /> تزويد الإدارة بالإيصال
                       </a>
                    </div>
                  </div>
                ) : (
                  /* --- ACTUAL WITHDRAW FORM --- */
                  <div className="space-y-6">
                    {/* اختيار المبلغ */}
                    <div className="bg-slate-800 p-5 rounded-3xl border border-white/5 mb-4">
                       <div className="flex justify-between items-center mb-4">
                         <h4 className="text-sm font-black text-white">تحديد المبلغ المراد سحبه</h4>
                         <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-1 rounded-lg font-bold">متاح: {convert(totalProfit, selectedCurrency)} {selectedCurrency}</span>
                       </div>
                       
                       <div className="flex items-center justify-between mb-4 gap-4">
                         <div className="flex items-center gap-2 bg-slate-900 p-1.5 rounded-xl border border-slate-700 w-full sm:w-auto">
                            <button onClick={() => { setWithdrawAll(true); setWithdrawAmount(totalProfit.toString()); }} className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${withdrawAll ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white'}`}>الكل</button>
                            <button onClick={() => setWithdrawAll(false)} className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${!withdrawAll ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white'}`}>مخصص</button>
                         </div>
                       </div>

                       {!withdrawAll ? (
                         <div className="relative">
                            <input 
                              type="number" 
                              value={withdrawAmount} 
                              onChange={(e) => setWithdrawAmount(e.target.value)}
                              className="w-full bg-slate-900 border border-emerald-500/50 rounded-xl py-3 px-4 text-white text-left font-mono font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500" 
                              placeholder="أدخل المبلغ"
                            />
                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-bold">{investor.currency}</span>
                         </div>
                       ) : (
                         <div className="w-full bg-slate-900/50 border border-slate-700 rounded-xl py-3 px-4 text-emerald-400 text-left font-mono font-black">
                            {totalProfit.toLocaleString('en-US')} {investor.currency}
                         </div>
                       )}
                    </div>

                    {/* اختيار طريقة السحب */}
                    <div>
                      <p className="text-xs font-black text-slate-400 mb-3 uppercase tracking-widest hidden">طريقة الاستلام</p>
                      <div className="grid grid-cols-2 gap-3">
                         <button
                          type="button"
                          onClick={() => setWithdrawMethod('bank')}
                          className={`p-4 rounded-2xl border font-bold text-sm transition-all flex flex-col items-center justify-center gap-2 ${withdrawMethod === 'bank' ? 'bg-emerald-500/15 border-emerald-500 text-emerald-400' : 'bg-slate-800 border-transparent text-slate-400 hover:bg-slate-700'}`}
                         >
                          <CreditCard size={24} className="mb-1" />
                          تحويل إلى البنك
                         </button>
                         <button
                          type="button"
                          onClick={() => setWithdrawMethod('wallet')}
                          className={`p-4 rounded-2xl border font-bold text-sm transition-all flex flex-col items-center justify-center gap-2 ${withdrawMethod === 'wallet' ? 'bg-blue-500/15 border-blue-500 text-blue-400' : 'bg-slate-800 border-transparent text-slate-400 hover:bg-slate-700'}`}
                         >
                          <Wallet size={24} className="mb-1" />
                          تحويل إلى محفظة
                         </button>
                      </div>
                    </div>

                    {/* بيانات الوجهة */}
                    <div className="bg-slate-800 p-6 rounded-3xl border border-slate-700">
                       <div className="flex justify-between items-center mb-5">
                          <h4 className="text-sm font-black text-white">{withdrawMethod === 'bank' ? 'بيانات الحساب البنكي' : 'بيانات المحفظة الرقمية'}</h4>
                          <button 
                            onClick={() => setUseCustomAccount(!useCustomAccount)} 
                            className="text-[10px] text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-lg font-bold hover:bg-emerald-500/20 transition-all"
                          >
                            {useCustomAccount ? 'العودة للمسجل مسبقاً' : (withdrawMethod === 'bank' ? 'السحب لحساب آخر' : 'السحب لمحفظة أخرى')}
                          </button>
                       </div>

                       {useCustomAccount ? (
                         withdrawMethod === 'bank' ? (
                           <div className="space-y-4">
                              <input type="text" value={customBankName} onChange={e => setCustomBankName(e.target.value)} className="w-full bg-slate-900 border border-slate-600 rounded-xl py-3 px-4 text-white placeholder-slate-500 text-right font-medium focus:border-emerald-500 focus:outline-none" placeholder="اسم البنك (مثال: بنك الراجحي)" />
                              <input type="text" value={customIban} onChange={e => setCustomIban(e.target.value)} className="w-full bg-slate-900 border border-slate-600 rounded-xl py-3 px-4 text-white placeholder-slate-500 text-left font-mono focus:border-emerald-500 focus:outline-none" placeholder="SA0000000000000000000" dir="ltr" />
                           </div>
                         ) : (
                           <div className="space-y-4">
                              <input type="text" value={customWallet} onChange={e => setCustomWallet(e.target.value)} className="w-full bg-slate-900 border border-slate-600 rounded-xl py-3 px-4 text-white placeholder-slate-500 text-left font-mono focus:border-emerald-500 focus:outline-none" placeholder="T**************************** (TRC20)" dir="ltr" />
                           </div>
                         )
                       ) : (
                         withdrawMethod === 'bank' ? (
                           <div className="space-y-4">
                              <div className="flex items-center gap-4 bg-slate-900 p-4 rounded-xl border border-slate-700">
                                 <Building className="text-slate-500" size={24} />
                                 <div>
                                   <p className="text-slate-400 text-[10px] font-bold mb-1">اسم البنك</p>
                                   <p className="text-white font-bold">{investor.investorBankName || 'غير مسجل'}</p>
                                 </div>
                              </div>
                              <div className="bg-slate-900 p-4 rounded-xl border border-slate-700">
                                 <p className="text-slate-400 text-[10px] font-bold mb-1 border-b border-slate-800 pb-2">رقم الآيبان (IBAN)</p>
                                 <p className="text-white font-mono break-all pt-2 text-sm">{investor.investorIBAN || 'غير مسجل'}</p>
                              </div>
                           </div>
                         ) : (
                           <div className="bg-slate-900 p-4 rounded-xl border border-slate-700 flex items-center gap-4">
                              <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center shrink-0">
                                <img src="https://cryptologos.cc/logos/tether-usdt-logo.png" alt="USDT" className="w-6 h-6 object-contain" />
                              </div>
                              <div className="overflow-hidden">
                                <p className="text-slate-400 text-[10px] font-bold mb-1">عنوان المحفظة (USDT TRC20)</p>
                                <p className="text-white font-mono text-xs break-all truncate">{investor.investorCryptoWallet || 'غير مسجل'}</p>
                              </div>
                           </div>
                         )
                       )}
                    </div>

                    <a
                      href={`${settings.telegramLink}?text=${encodeURIComponent(`طلب سحب أرباح\nالاسم: ${investor.name}\nالمبلغ المطلوب: ${withdrawAmount} ${investor.currency}\nطريقة السحب: ${withdrawMethod === 'bank' ? 'حساب بنكي' : 'محفظة رقمية'}\n${withdrawMethod === 'bank' ? `البنك: ${useCustomAccount ? customBankName : investor.investorBankName}\nIBAN: ${useCustomAccount ? customIban : investor.investorIBAN}` : `المحفظة: ${useCustomAccount ? customWallet : investor.investorCryptoWallet}`}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 p-4 rounded-2xl font-black text-white hover:text-white text-lg transition-all active:scale-[0.98] shadow-xl flex items-center justify-center gap-2"
                    >
                      تأكيد تقديم طلب السحب <ArrowRightLeft size={18} />
                    </a>
                  </div>
                )}
             </div>
          </div>
        </div>
      )}

    </div>
  );
}
