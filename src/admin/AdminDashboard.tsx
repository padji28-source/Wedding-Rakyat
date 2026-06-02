import { useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Package, Tag, CalendarCheck, FileBarChart, Menu, X, LogOut } from 'lucide-react';
import DashboardHome from './DashboardHome';
import PackageManage from './PackageManage';
import PromoManage from './PromoManage';
import BookingManage from './BookingManage';
import ReportPage from './ReportPage';

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Ringkasan', href: '/admin', icon: LayoutDashboard },
    { name: 'Manajemen Paket', href: '/admin/packages', icon: Package },
    { name: 'Manajemen Promo', href: '/admin/promos', icon: Tag },
    { name: 'Booking & Jadwal', href: '/admin/bookings', icon: CalendarCheck },
    { name: 'Laporan', href: '/admin/reports', icon: FileBarChart },
  ];

  return (
    <div className="min-h-screen bg-sage-50 font-sans flex">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-sage-200 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="h-16 flex items-center px-6 border-b border-sage-200">
          <Link to="/" className="text-xl font-serif text-sage-900 font-bold shrink-0">Wedding Rakyat</Link>
          <span className="ml-2 text-xs font-sans tracking-widest text-primary-600 uppercase bg-primary-50 px-2 py-0.5 rounded-full">Admin</span>
        </div>
        
        <nav className="p-4 space-y-1">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`
                  flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors
                  ${isActive 
                    ? 'bg-primary-50 text-primary-700' 
                    : 'text-sage-600 hover:bg-sage-50 hover:text-sage-900'}
                `}
                onClick={() => setSidebarOpen(false)}
              >
                <item.icon className={`mr-3 h-5 w-5 ${isActive ? 'text-primary-600' : 'text-sage-400'}`} />
                {item.name}
              </Link>
            );
          })}
        </nav>
        
        <div className="absolute bottom-0 w-full p-4 border-t border-sage-200">
          <Link to="/" className="flex items-center px-4 py-3 text-sm font-medium text-sage-600 rounded-lg hover:bg-sage-50 hover:text-sage-900 transition-colors">
            <LogOut className="mr-3 h-5 w-5 text-sage-400" />
            Keluar Navigasi
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 bg-sage-50/50">
        <header className="h-16 bg-white border-b border-sage-200 flex items-center justify-between px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden text-sage-500 hover:text-sage-700 focus:outline-none"
          >
            {sidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
          
          <div className="ml-auto flex items-center">
            <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold text-sm">
              AD
            </div>
            <span className="ml-3 text-sm font-medium text-sage-700 hidden sm:block">Admin Utama</span>
          </div>
        </header>

        <main className="flex-1 overflow-auto">
          <Routes>
            <Route path="/" element={<DashboardHome />} />
            <Route path="/packages" element={<PackageManage />} />
            <Route path="/promos" element={<PromoManage />} />
            <Route path="/bookings" element={<BookingManage />} />
            <Route path="/reports" element={<ReportPage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
