import { useState } from 'react';
import { Search, Clock, CheckCircle2, XCircle, FileText, CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react';
import { useAdmin, Booking } from './AdminContext';

export default function BookingManage() {
  const { bookings, setBookings } = useAdmin();
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  const [currentMonthIndex, setCurrentMonthIndex] = useState(7); // Default to August
  const [currentYear, setCurrentYear] = useState(2026);

  const prevMonth = () => {
    if (currentMonthIndex === 0) {
      setCurrentMonthIndex(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonthIndex(currentMonthIndex - 1);
    }
  };

  const nextMonth = () => {
    if (currentMonthIndex === 11) {
      setCurrentMonthIndex(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonthIndex(currentMonthIndex + 1);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending_dp':
        return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200"><Clock className="w-3.5 h-3.5" /> Menunggu DP</span>;
      case 'confirmed':
        return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200"><CheckCircle2 className="w-3.5 h-3.5" /> DP Diterima</span>;
      case 'completed':
        return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200"><CheckCircle2 className="w-3.5 h-3.5" /> Selesai</span>;
      case 'cancelled':
        return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-rose-50 text-rose-700 border border-rose-200"><XCircle className="w-3.5 h-3.5" /> Dibatalkan</span>;
      default:
        return null;
    }
  };

  const filtered = bookings.filter(b => 
    (filter === 'all' || b.status === filter) &&
    (b.id.toLowerCase().includes(search.toLowerCase()) || b.client.toLowerCase().includes(search.toLowerCase()))
  );

  const handleUpdateStatus = (newStatus: Booking['status']) => {
    if (!selectedBooking) return;
    setBookings(bookings.map(b => b.id === selectedBooking.id ? { ...b, status: newStatus } : b));
    setSelectedBooking({ ...selectedBooking, status: newStatus });
  };

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-serif text-sage-900">Booking & Jadwal</h1>
          <p className="text-sage-500 text-sm mt-1">Kelola reservasi dan pantau status pembayaran.</p>
        </div>
      </div>

      <div className="mb-8 bg-white rounded-xl shadow-sm border border-sage-200 p-6">
        <div className="flex items-center justify-between mb-4 border-b border-sage-100 pb-4">
          <div className="flex items-center gap-2 text-sage-900 font-medium">
            <CalendarDays className="w-5 h-5 text-primary-600" />
            Kalender Booking 2026
          </div>
          {/* Legends */}
          <div className="flex flex-wrap gap-4 text-xs font-medium text-sage-700 mt-2 sm:mt-0">
            <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm bg-amber-100 border border-amber-200"></div> Menunggu DP</div>
            <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm bg-blue-100 border border-blue-200"></div> DP Diterima</div>
            <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm bg-emerald-100 border border-emerald-200"></div> Selesai</div>
          </div>
        </div>

        <div className="flex flex-col items-center max-w-lg mx-auto">
          <div className="flex items-center justify-between w-full mb-4 px-4">
            <button onClick={prevMonth} className="p-2 rounded-full hover:bg-sage-100 text-sage-600 transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <h3 className="font-semibold text-lg text-sage-900">
              {new Date(currentYear, currentMonthIndex, 1).toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })}
            </h3>
            <button onClick={nextMonth} className="p-2 rounded-full hover:bg-sage-100 text-sage-600 transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          
          <div className="w-full border border-sage-100 rounded-lg p-6 bg-sage-50/50">
            <div className="grid grid-cols-7 gap-2 text-center text-sm mb-4 text-sage-600 font-medium">
              <div>Min</div><div>Sen</div><div>Sel</div><div>Rab</div><div>Kam</div><div>Jum</div><div>Sab</div>
            </div>
            <div className="grid grid-cols-7 gap-2">
              {Array.from({ length: new Date(currentYear, currentMonthIndex, 1).getDay() }).map((_, i) => (
                <div key={`empty-${i}`} className="aspect-square"></div>
              ))}
              {Array.from({ length: new Date(currentYear, currentMonthIndex + 1, 0).getDate() }).map((_, i) => {
                const day = i + 1;
                const dayBookings = bookings.filter(b => {
                  const d = new Date(b.date);
                  return d.getDate() === day && d.getMonth() === currentMonthIndex && d.getFullYear() === currentYear;
                });
                
                const activeBooking = dayBookings.find(b => b.status !== 'cancelled');
                
                let bgColor = 'text-sage-700 hover:bg-white bg-transparent border border-transparent';
                let title = 'Kosong';
                
                if (activeBooking) {
                  title = `${activeBooking.client} - ${getStatusBadge(activeBooking.status)?.props?.children?.[1] || activeBooking.status}`;
                  if (activeBooking.status === 'pending_dp') bgColor = 'bg-amber-100 text-amber-700 border-amber-200 font-bold';
                  else if (activeBooking.status === 'confirmed') bgColor = 'bg-blue-100 text-blue-700 border-blue-200 font-bold';
                  else if (activeBooking.status === 'completed') bgColor = 'bg-emerald-100 text-emerald-700 border-emerald-200 font-bold';
                }

                return (
                  <div 
                    key={day} 
                    className={`aspect-square flex items-center justify-center rounded-lg text-sm sm:text-base cursor-pointer transition-colors ${bgColor}`}
                    title={title}
                    onClick={() => activeBooking && setSelectedBooking(activeBooking)}
                  >
                    {day}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-sage-200 overflow-hidden mb-8">
        <div className="p-4 border-b border-sage-200 bg-sage-50/50 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex gap-2 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0">
            {['all', 'pending_dp', 'confirmed', 'completed', 'cancelled'].map((f) => (
              <button 
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  filter === f ? 'bg-primary-100 text-primary-700' : 'text-sage-600 hover:bg-sage-100'
                }`}
              >
                {f === 'all' ? 'Semua' : 
                 f === 'pending_dp' ? 'Menunggu DP' : 
                 f === 'confirmed' ? 'DP Diterima' : 
                 f === 'completed' ? 'Selesai' : 'Dibatalkan'}
              </button>
            ))}
          </div>
          <div className="relative max-w-xs w-full">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-sage-400" />
            <input 
              type="text" 
              placeholder="Cari ID atau nama..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-md border border-sage-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-sage-50/50 text-sage-600 font-medium">
              <tr>
                <th className="px-6 py-4">ID Booking</th>
                <th className="px-6 py-4">Klien</th>
                <th className="px-6 py-4">Paket & Tanggal</th>
                <th className="px-6 py-4">Total</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sage-200">
              {filtered.map((booking) => (
                <tr key={booking.id} className="hover:bg-sage-50 transition-colors text-sage-800">
                  <td className="px-6 py-4 font-mono font-medium text-primary-700">{booking.id}</td>
                  <td className="px-6 py-4 font-medium">{booking.client}</td>
                  <td className="px-6 py-4">
                    <div className="text-sage-900 font-medium">{booking.package}</div>
                    <div className="text-sage-500 text-xs mt-1">{new Date(booking.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</div>
                  </td>
                  <td className="px-6 py-4 font-medium">{booking.amountString}</td>
                  <td className="px-6 py-4">
                    {getStatusBadge(booking.status)}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button onClick={() => setSelectedBooking(booking)} className="text-sage-500 hover:text-primary-600 transition-colors flex items-center justify-end gap-1.5 ml-auto text-xs font-medium">
                      <FileText className="w-4 h-4" /> Detail
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-sage-500">
                    Tidak ada booking dengan status tersebut.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="px-6 py-4 border-b border-sage-200 flex justify-between items-center">
              <h3 className="text-lg font-medium text-sage-900">Detail Booking</h3>
              <button onClick={() => setSelectedBooking(null)} className="text-sage-400 hover:text-sage-600">
                <XCircle className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-sage-500">ID Booking</p>
                  <p className="font-medium text-sage-900">{selectedBooking.id}</p>
                </div>
                <div>
                  <p className="text-sage-500">Tanggal Acara</p>
                  <p className="font-medium text-sage-900">{new Date(selectedBooking.date).toLocaleDateString('id-ID')}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-sage-500">Klien</p>
                  <p className="font-medium text-sage-900">{selectedBooking.client}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-sage-500">Paket</p>
                  <p className="font-medium text-sage-900">{selectedBooking.package}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-sage-500 mb-2">Status Pembayaran</p>
                  <div className="flex gap-2 flex-wrap">
                    <button 
                      onClick={() => handleUpdateStatus('pending_dp')}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors ${selectedBooking.status === 'pending_dp' ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-white border-sage-200 text-sage-600 hover:bg-sage-50'}`}
                    >Menunggu DP</button>
                    <button 
                      onClick={() => handleUpdateStatus('confirmed')}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors ${selectedBooking.status === 'confirmed' ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-white border-sage-200 text-sage-600 hover:bg-sage-50'}`}
                    >DP Diterima</button>
                    <button 
                      onClick={() => handleUpdateStatus('completed')}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors ${selectedBooking.status === 'completed' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-white border-sage-200 text-sage-600 hover:bg-sage-50'}`}
                    >Selesai</button>
                    <button 
                      onClick={() => handleUpdateStatus('cancelled')}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors ${selectedBooking.status === 'cancelled' ? 'bg-rose-50 text-rose-700 border-rose-200' : 'bg-white border-sage-200 text-sage-600 hover:bg-sage-50'}`}
                    >Batal</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
