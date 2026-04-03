import { useState, useEffect } from 'react';

interface SubscriptionData {
  id: number; name: string; country: string; phone: string; iban: string; package_id: string; status: string; created_at: string;
}

export default function AdminSubscriptionsTab() {
  const [subscriptions, setSubscriptions] = useState<SubscriptionData[]>([]);

  useEffect(() => {
    const fetchSubs = async () => {
      try {
        const res = await fetch('/api/subscriptions');
        if (res.ok) setSubscriptions(await res.json());
      } catch (e) {}
    };
    fetchSubs();
  }, []);

  return (
    <div dir="rtl">
      <h2 className="text-xl font-bold mb-6 text-white text-right">طلبات الاشتراك الجديدة</h2>
      <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-700/50">
              <tr className="text-gray-400">
                <th className="py-3 px-4 text-right">التاريخ</th>
                <th className="py-3 px-4 text-right">الهاتف</th>
                <th className="py-3 px-4 text-right">الآيبان</th>
                <th className="py-3 px-4 text-right">الباقة المختارة</th>
                <th className="py-3 px-4 text-right">الدولة</th>
                <th className="py-3 px-4 text-right">اسم العميل</th>
              </tr>
            </thead>
            <tbody>
              {subscriptions.map(sub => (
                <tr key={sub.id} className="border-t border-slate-700 hover:bg-slate-700/30">
                  <td className="py-3 px-4 text-gray-400 text-xs">{new Date(sub.created_at).toLocaleString('ar-AE')}</td>
                  <td className="py-3 px-4 font-mono text-xs">{sub.phone}</td>
                  <td className="py-3 px-4 font-mono text-[10px] break-all">{sub.iban || '-'}</td>
                  <td className="py-3 px-4 text-amber-400 font-bold">{sub.package_id}</td>
                  <td className="py-3 px-4">{sub.country}</td>
                  <td className="py-3 px-4 font-bold text-white">{sub.name}</td>
                </tr>
              ))}
              {subscriptions.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-gray-500">لا توجد طلبات اشتراك مسجلة حالياً.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
