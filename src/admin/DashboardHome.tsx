import { Package, CalendarCheck, TrendingUp, DollarSign } from 'lucide-react';

import { useAdmin } from './AdminContext';

export default function DashboardHome() {
  const { packages, bookings } = useAdmin();

  const totalPendapatan = bookings.reduce((sum, b) => b.status === "completed" || b.status === "confirmed" ? sum + b.amount : sum, 0);
  const activeBookings = bookings.filter(b => b.status === "pending_dp" || b.status === "confirmed").length;

  const stats = [
    { name: 'Total Pendapatan', value: `Rp ${totalPendapatan.toLocaleString('id-ID')}`, icon: DollarSign, change: '+12%', changeType: 'positive' },
    { name: 'Booking Aktif', value: activeBookings.toString(), icon: CalendarCheck, change: '+4', changeType: 'positive' },
    { name: 'Total Paket', value: packages.length.toString(), icon: Package, change: '0', changeType: 'neutral' },
    { name: 'Konversi', value: '3.2%', icon: TrendingUp, change: '+0.5%', changeType: 'positive' },
  ];

  // Calculate popular packages based on bookings
  const packageStats = packages.map(pkg => {
    const pkgBookings = bookings.filter(b => b.package === pkg.name);
    const count = pkgBookings.length;
    const rev = pkgBookings.reduce((sum, b) => b.status === "completed" || b.status === "confirmed" ? sum + b.amount : sum, 0);
    return { name: pkg.name, bookings: count, rev };
  }).filter(p => p.bookings > 0).sort((a, b) => b.bookings - a.bookings).slice(0, 3);
  const activities = [...bookings].sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 3).map(b => ({
    text: `Booking ${b.status === 'cancelled' ? 'dibatalkan' : 'baru'} dari ${b.client} untuk ${b.package}`,
    time: new Date(b.date).toLocaleDateString('id-ID'),
  }));

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-serif text-sage-900">Ringkasan Metrik</h1>
        <p className="text-sage-500 text-sm mt-1">Performa bisnis Wedding Rakyat bulan ini.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white rounded-xl shadow-sm border border-sage-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-sage-500">{stat.name}</p>
                <p className="text-2xl font-bold text-sage-900 mt-2">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-lg ${
                stat.changeType === 'positive' ? 'bg-emerald-50 text-emerald-600' : 'bg-sage-50 text-sage-600'
              }`}>
                <stat.icon className="w-6 h-6" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className={`font-medium ${
                stat.changeType === 'positive' ? 'text-emerald-600' : 'text-sage-500'
              }`}>
                {stat.change}
              </span>
              <span className="text-sage-400 ml-2">dari bulan lalu</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl shadow-sm border border-sage-200 p-6">
          <h2 className="text-lg font-medium text-sage-900 mb-4">Paket Paling Laris</h2>
          <div className="space-y-4">
            {packageStats.map((pkg, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 rounded-lg bg-sage-50 border border-sage-100">
                <div>
                  <p className="font-medium text-sage-900">{pkg.name}</p>
                  <p className="text-sm text-sage-500">{pkg.bookings} booking</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-primary-700">Rp {pkg.rev.toLocaleString("id-ID")}</p>
                </div>
              </div>
            ))}
            {packageStats.length === 0 && (
              <p className="text-sm text-sage-500 italic">Belum ada data paket.</p>
            )}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-sage-200 p-6">
          <h2 className="text-lg font-medium text-sage-900 mb-4">Aktivitas Terbaru</h2>
          <div className="space-y-6">
            {activities.map((act, idx) => (
              <div key={idx} className="flex relative pl-5 before:absolute before:left-0 before:top-2 before:w-2 before:h-2 before:rounded-full before:bg-primary-400">
                <div>
                  <p className="text-sm text-sage-800">{act.text}</p>
                  <p className="text-xs text-sage-400 mt-1">{act.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
