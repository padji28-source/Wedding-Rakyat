import { Download, TrendingUp, TrendingDown } from 'lucide-react';
import { useAdmin } from './AdminContext';

export default function ReportPage() {
  const { bookings } = useAdmin();

  const reports = [
    { month: 'Agustus 2026', income: 'Rp 450.000.000', bookings: 24, growth: '+12%', type: 'up' },
    { month: 'Juli 2026', income: 'Rp 400.000.000', bookings: 20, growth: '+5%', type: 'up' },
    { month: 'Juni 2026', income: 'Rp 380.000.000', bookings: 18, growth: '-2%', type: 'down' },
  ];

  const handleDownloadExcel = () => {
    // Generate CSV representing Excel
    const headers = ['Bulan', 'Total Pendapatan', 'Jumlah Booking', 'Pertumbuhan'];
    const rows = reports.map(r => [
      r.month,
      r.income.replace(/\./g, ''), // remove dots for valid parsing if needed, but keeping string is fine
      r.bookings.toString(),
      r.growth
    ]);
    
    // Also include raw booking data for details
    const bookingHeaders = ['\nID Booking', 'Klien', 'Paket', 'Tanggal', 'Status', 'Total'];
    const bookingRows = bookings.map(b => [
      b.id,
      b.client,
      b.package,
      b.date,
      b.status,
      b.amount.toString()
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + headers.join(",") + "\n"
      + rows.map(e => e.join(",")).join("\n")
      + "\n"
      + bookingHeaders.join(",") + "\n"
      + bookingRows.map(e => e.join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "laporan_wedding_rakyat_2026.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-serif text-sage-900">Laporan Keuangan</h1>
          <p className="text-sage-500 text-sm mt-1">Rekapitulasi pendapatan dan performa bulanan.</p>
        </div>
        <button onClick={handleDownloadExcel} className="flex items-center gap-2 bg-white border border-sage-200 text-sage-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-sage-50 transition-colors">
          <Download className="w-4 h-4" />
          Unduh Laporan (CSV)
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-sage-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-sage-50/50 text-sage-600 font-medium">
              <tr>
                <th className="px-6 py-4">Bulan</th>
                <th className="px-6 py-4">Total Pendapatan</th>
                <th className="px-6 py-4">Jumlah Booking</th>
                <th className="px-6 py-4">Pertumbuhan (MoM)</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sage-200">
              {reports.map((report, idx) => (
                <tr key={idx} className="hover:bg-sage-50 transition-colors text-sage-800">
                  <td className="px-6 py-4 font-medium">{report.month}</td>
                  <td className="px-6 py-4 font-bold text-primary-700">{report.income}</td>
                  <td className="px-6 py-4">{report.bookings} acara</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 font-medium ${report.type === 'up' ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {report.type === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                      {report.growth}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                     <button className="text-primary-600 hover:text-primary-800 transition-colors font-medium">Detail</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
