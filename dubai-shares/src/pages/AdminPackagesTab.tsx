import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Save, CheckCircle, X } from 'lucide-react';

interface PackageData {
  id: number; country: string; flag: string; currency: string; subtitle: string;
  capital: string; dailyProfit: string; totalReturn: string; duration: string;
  popular: boolean;
}

const emptyForm: Omit<PackageData, 'id'> = {
  country: '', flag: '🇦🇪', currency: 'AED', subtitle: 'مدة 60 يوماً - أرباح يومية مضمونة',
  capital: '', dailyProfit: '', totalReturn: '', duration: '60 يوم', popular: false
};

export default function AdminPackagesTab() {
  const [packages, setPackages] = useState<PackageData[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<Omit<PackageData, 'id'>>(emptyForm);
  const [editId, setEditId] = useState<number | null>(null);

  const fetchPackages = async () => {
    try {
      const res = await fetch('/api/packages');
      if (res.ok) setPackages(await res.json());
    } catch (e) {}
  };

  useEffect(() => { fetchPackages(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = editId !== null ? `/api/packages/${editId}` : '/api/packages';
    const method = editId !== null ? 'PATCH' : 'POST';
    try {
      const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      if (res.ok) {
        await fetchPackages();
        setShowForm(false);
        setEditId(null);
        setForm(emptyForm);
      }
    } catch (e) {}
  };

  const handleEdit = (pkg: PackageData) => {
    const { id, ...rest } = pkg;
    setForm(rest);
    setEditId(id);
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (confirm('هل أنت متأكد من حذف هذه الباقة؟')) {
      await fetch(`/api/packages/${id}`, { method: 'DELETE' });
      fetchPackages();
    }
  };

  const inputCls = 'w-full bg-slate-700 text-white px-4 py-2.5 rounded-lg border border-slate-600 focus:outline-none focus:ring-2 focus:ring-amber-500 text-right';

  if (showForm) {
    return (
      <div dir="rtl">
        <h2 className="text-xl font-bold mb-6 text-white text-right">{editId ? 'تعديل الباقة' : 'إضافة باقة جديدة'}</h2>
        <form onSubmit={handleSubmit} className="bg-slate-800 rounded-xl border border-slate-700 p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="text-right">
              <label className="text-gray-300 text-sm block mb-2">الدولة</label>
              <input type="text" value={form.country} onChange={e => setForm({...form, country: e.target.value})} className={inputCls} placeholder="تلقائياً يتم تجميع الباقات حسب الدولة المدخلة" required />
            </div>
            <div className="text-right">
              <label className="text-gray-300 text-sm block mb-2">علم الدولة (Emoji)</label>
              <input type="text" value={form.flag} onChange={e => setForm({...form, flag: e.target.value})} className={inputCls} placeholder="مثال: 🇸🇦" required />
            </div>
            <div className="text-right">
              <label className="text-gray-300 text-sm block mb-2">العملة</label>
              <input type="text" value={form.currency} onChange={e => setForm({...form, currency: e.target.value})} className={inputCls} placeholder="SAR" required />
            </div>
            <div className="text-right">
              <label className="text-gray-300 text-sm block mb-2">العنوان الفرعي</label>
              <input type="text" value={form.subtitle} onChange={e => setForm({...form, subtitle: e.target.value})} className={inputCls} />
            </div>
            <div className="text-right">
              <label className="text-gray-300 text-sm block mb-2">رأس المال</label>
              <input type="text" value={form.capital} onChange={e => setForm({...form, capital: e.target.value})} className={inputCls} placeholder="مثال: 5,000" required />
            </div>
            <div className="text-right">
              <label className="text-gray-300 text-sm block mb-2">الربح اليومي</label>
              <input type="text" value={form.dailyProfit} onChange={e => setForm({...form, dailyProfit: e.target.value})} className={inputCls} placeholder="مثال: 1,800" required />
            </div>
            <div className="text-right">
              <label className="text-gray-300 text-sm block mb-2">الربح الإجمالي</label>
              <input type="text" value={form.totalReturn} onChange={e => setForm({...form, totalReturn: e.target.value})} className={inputCls} placeholder="مثال: 108,000" required />
            </div>
            <div className="text-right">
              <label className="text-gray-300 text-sm block mb-2">المدة</label>
              <input type="text" value={form.duration} onChange={e => setForm({...form, duration: e.target.value})} className={inputCls} />
            </div>
            <div className="text-right flex items-center gap-2 md:col-span-2">
              <input type="checkbox" id="popular" checked={form.popular} onChange={e => setForm({...form, popular: e.target.checked})} className="w-5 h-5 rounded border-slate-600 bg-slate-700 text-amber-500 focus:ring-amber-500" />
              <label htmlFor="popular" className="text-gray-300 text-sm">تحديد كباقة مميزة الأكثر طلباً 🔥</label>
            </div>
          </div>
          <div className="flex gap-3 mt-6 justify-end">
            <button type="button" onClick={() => { setShowForm(false); setEditId(null); setForm(emptyForm); }} className="px-6 py-2.5 rounded-lg bg-slate-700 text-gray-300 hover:bg-slate-600 transition-colors">إلغاء</button>
            <button type="submit" className="px-6 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white font-bold transition-colors">حفظ الباقة</button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div dir="rtl">
      <div className="flex items-center justify-between mb-6">
        <button onClick={() => setShowForm(true)} className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors">
          <Plus size={16} /> إضافة باقة جديدة
        </button>
        <h2 className="text-xl font-bold text-white text-right">إدارة الباقات والعروض</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {packages.map(pkg => (
          <div key={pkg.id} className="bg-slate-800 rounded-xl border border-slate-700 p-5 relative">
            {pkg.popular && <span className="absolute top-2 right-2 flex items-center bg-amber-500/20 text-amber-500 px-2 py-0.5 rounded-full text-[10px] font-bold">🔥 الأكثر طلباً</span>}
            <div className="flex justify-between items-start mb-4">
              <div className="flex gap-2">
                <button onClick={() => handleEdit(pkg)} className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center hover:bg-blue-500/20"><Edit2 size={14} /></button>
                <button onClick={() => handleDelete(pkg.id)} className="w-8 h-8 rounded-lg bg-red-500/10 text-red-400 flex items-center justify-center hover:bg-red-500/20"><Trash2 size={14} /></button>
              </div>
              <div className="text-right">
                <h3 className="text-lg font-bold text-white mb-1">{pkg.country} {pkg.flag}</h3>
                <p className="text-[10px] text-gray-400">{pkg.subtitle}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-right text-xs">
              <div className="bg-slate-900/50 p-2 rounded-lg border border-slate-700/50">
                <p className="text-gray-500 mb-1">رأس المال</p>
                <p className="font-bold text-white">{pkg.capital} {pkg.currency}</p>
              </div>
              <div className="bg-emerald-500/10 p-2 rounded-lg border border-emerald-500/20">
                <p className="text-emerald-500 mb-1">الربح اليومي</p>
                <p className="font-bold text-emerald-400">{pkg.dailyProfit} {pkg.currency}</p>
              </div>
            </div>
          </div>
        ))}
        {packages.length === 0 && (
          <div className="col-span-full py-10 text-center text-gray-500 bg-slate-800 rounded-xl border border-slate-700 border-dashed">
            لا توجد باقات حالياً. انقر على إضافة باقة جديدة للبدء.
          </div>
        )}
      </div>
    </div>
  );
}
