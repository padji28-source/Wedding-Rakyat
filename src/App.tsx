/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PackageSection from './components/PackageSection';
import PromoSection from './components/PromoSection';
import BookingSection from './components/BookingSection';
import Footer from './components/Footer';
import FloatingContact from './components/FloatingContact';
import AdminDashboard from './admin/AdminDashboard';

function LandingPage() {
  return (
    <div className="min-h-screen bg-primary-50 font-sans selection:bg-primary-200">
      <Navbar />
      <Hero />
      <PromoSection />
      <PackageSection />
      <BookingSection />
      <Footer />
      <FloatingContact />
    </div>
  );
}

import { AdminProvider } from './admin/AdminContext';

export default function App() {
  return (
    <AdminProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/admin/*" element={<AdminDashboard />} />
        </Routes>
      </BrowserRouter>
    </AdminProvider>
  );
}
