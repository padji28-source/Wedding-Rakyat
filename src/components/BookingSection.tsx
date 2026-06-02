import { useState, FormEvent } from 'react';
import { useAdmin } from '../admin/AdminContext';

export default function BookingSection() {
  const { packages, promos, bookings, setBookings } = useAdmin();
  const [step, setStep] = useState(1);
  const [isCheckingDate, setIsCheckingDate] = useState(false);
  const [dateError, setDateError] = useState('');
  
  const [formData, setFormData] = useState({
    packageId: '',
    eventDate: '',
    location: '',
    name: '',
    phone: '',
    email: '',
    promoCode: ''
  });

  const [bookingStatus, setBookingStatus] = useState<'idle' | 'success'>('idle');
  const [createdBookingId, setCreatedBookingId] = useState('');
  const [discountInfo, setDiscountInfo] = useState<{ amount: number, msg: string } | null>(null);

  const handleDateCheck = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.packageId || !formData.eventDate || !formData.location) return;

    setIsCheckingDate(true);
    setDateError('');

    // Simulate backend check Kuota Tanggal
    setTimeout(() => {
      setIsCheckingDate(false);
      const randomIsFull = Math.random() < 0.2; // 20% chance the date is full
      if (randomIsFull) {
        setDateError('Mohon maaf, kuota untuk tanggal tersebut telah penuh. Silakan tentukan tanggal lain.');
      } else {
        setStep(2);
      }
    }, 1200);
  };

  const handleApplyPromo = () => {
    if (!formData.promoCode) return;
    const promo = promos.find(p => p.code === formData.promoCode.toUpperCase() && p.status === 'active');
    
    if (promo) {
      const selectedPkg = packages.find(p => p.id === Number(formData.packageId));
      if (!selectedPkg) return;

      let amount = 0;
      if (promo.type === 'fixed') {
        const numVal = parseInt(promo.discount.replace(/[^0-9]/g, ''), 10);
        amount = isNaN(numVal) ? 0 : numVal;
      } else if (promo.type === 'percentage') {
        const numVal = parseInt(promo.discount.replace(/[^0-9]/g, ''), 10);
        amount = selectedPkg.price * ((isNaN(numVal) ? 0 : numVal) / 100);
        if (amount > 2000000) amount = 2000000;
      }
      setDiscountInfo({ amount, msg: 'Kode promo berhasil diaplikasikan.' });
    } else {
      setDiscountInfo({ amount: 0, msg: 'Kode promo tidak valid atau telah usang.' });
    }
  };

  const formatRp = (num: number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(num);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const selectedPkg = packages.find(p => p.id === Number(formData.packageId));
    
    // add to bookings
    const newId = `WR-${1000 + bookings.length + 1}`;
    
    // Calculate final price here for submission
    const currentFinalPrice = selectedPkg ? selectedPkg.price - (discountInfo?.amount || 0) : 0;
    
    setBookings([...bookings, {
      id: newId,
      client: formData.name,
      package: selectedPkg ? selectedPkg.name : '',
      date: formData.eventDate,
      status: 'pending_dp',
      amount: currentFinalPrice,
      amountString: formatRp(currentFinalPrice)
    }]);

    setCreatedBookingId(newId);
    setBookingStatus('success');
  };

  const selectedPackage = packages.find(p => p.id === Number(formData.packageId));
  const finalPrice = selectedPackage ? selectedPackage.price - (discountInfo?.amount || 0) : 0;

  if (bookingStatus === 'success') {
    return (
      <section id="booking" className="py-32 bg-primary-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-sm p-12 text-center border border-primary-200 shadow-sm">
            <div className="w-20 h-20 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center mx-auto mb-8">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path></svg>
            </div>
            <h2 className="text-3xl font-serif text-sage-900 mb-4">Reservasi Berhasil</h2>
            <p className="text-sage-600 text-lg mb-10 font-light">
              Terima kasih, <span className="font-medium text-sage-800">{formData.name}</span>. Tim konsultan kami akan segera menghubungi Anda melalui WhatsApp di nomor <span className="font-medium text-sage-800">{formData.phone}</span> untuk konfirmasi lebih lanjut.
            </p>
            <div className="bg-primary-50/50 rounded-sm p-8 border border-primary-100 max-w-md mx-auto text-left">
              <p className="text-xs tracking-widest uppercase text-sage-500 mb-2">Kode Booking</p>
              <p className="font-mono text-primary-700 font-medium mb-6 text-xl">{createdBookingId}</p>

              <p className="text-xs tracking-widest uppercase text-sage-500 mb-2">Status</p>
              <p className="font-serif text-primary-700 mb-6 bg-primary-100 inline-block px-4 py-1.5 rounded-sm text-sm">Menunggu Konfirmasi</p>
              
              <p className="text-xs tracking-widest uppercase text-sage-500 mb-2">Paket Pilihan</p>
              <p className="font-medium text-sage-900 mb-6">{selectedPackage?.name}</p>

              <p className="text-xs tracking-widest uppercase text-sage-500 mb-2">Waktu & Tempat</p>
              <p className="font-medium text-sage-900 mb-6">{formData.eventDate} <br/><span className="text-sage-600 font-light">{formData.location}</span></p>

              <div className="border-t border-primary-200 pt-6 flex justify-between items-center mt-2">
                <p className="text-sage-800 font-medium tracking-wide">Total Estimasi</p>
                <p className="text-xl font-serif text-sage-900">{formatRp(finalPrice)}</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
              <button 
                onClick={() => {
                  const num = formData.phone.startsWith('0') ? '62' + formData.phone.slice(1) : formData.phone;
                  const text = encodeURIComponent(`Halo, saya ingin mengkonfirmasi pemesanan paket pernikahan.\n\nKode Booking: ${createdBookingId}\nNama Lengkap: ${formData.name}\nPaket: ${selectedPackage?.name}\nTanggal: ${formData.eventDate}\nLokasi: ${formData.location}\nTotal Estimasi: ${formatRp(finalPrice)}`);
                  window.open(`https://wa.me/${num}?text=${text}`, '_blank');
                }}
                className="w-full sm:w-auto bg-[#25D366] text-white px-6 py-3 rounded-sm text-sm font-medium hover:bg-[#128C7E] transition-colors"
              >
                Kirim via WhatsApp
              </button>
              
              <button 
                onClick={() => {
                  const invoiceText = `INVOICE RESERVASI\n=================\n\nKode Booking: ${createdBookingId}\nNama Pemesan: ${formData.name}\nNomor Telepon: ${formData.phone}\nEmail: ${formData.email}\n\nPaket Pilihan: ${selectedPackage?.name}\nEstimasi Tanggal: ${formData.eventDate}\nLokasi: ${formData.location}\n\nSubtotal: ${formatRp(selectedPackage?.price || 0)}\nDiskon: ${discountInfo ? '-' + formatRp(discountInfo.amount) : '0'}\nTotal Estimasi: ${formatRp(finalPrice)}\n\nTerima kasih atas reservasi Anda.`;
                  const blob = new Blob([invoiceText], { type: 'text/plain' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `Invoice_Reservasi_${createdBookingId}.txt`;
                  document.body.appendChild(a);
                  a.click();
                  document.body.removeChild(a);
                  URL.revokeObjectURL(url);
                }}
                className="w-full sm:w-auto bg-primary-600 text-white px-6 py-3 rounded-sm text-sm font-medium hover:bg-primary-700 transition-colors"
              >
                Unduh Kode Booking
              </button>
            </div>

            <button onClick={() => window.location.reload()} className="mt-8 text-xs tracking-widest uppercase text-sage-500 hover:text-sage-900 transition-colors border-b border-primary-300 pb-1">Kembali Beranda</button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="booking" className="py-32 bg-primary-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif text-sage-900 mb-6">Reservasi</h2>
          <div className="w-16 h-px bg-primary-400 mx-auto mb-6"></div>
          <p className="text-sage-600 text-lg font-light">Langkah awal menuju momen istimewa Anda.</p>
        </div>

        <div className="bg-white rounded-sm p-8 md:p-12 shadow-sm border border-primary-200">
          
          {/* Progress Indicators */}
          <div className="flex gap-4 mb-12 border-b border-primary-100 pb-4">
            <div className={`flex-1 text-center pb-4 text-xs tracking-widest uppercase font-medium transition-colors ${step >= 1 ? 'border-b-[3px] border-primary-600 text-primary-800' : 'text-primary-300'}`}>
              1. Ketersediaan
            </div>
            <div className={`flex-1 text-center pb-4 text-xs tracking-widest uppercase font-medium transition-colors ${step >= 2 ? 'border-b-[3px] border-primary-600 text-primary-800' : 'text-primary-300'}`}>
              2. Data Diri
            </div>
          </div>

          {step === 1 && (
            <form onSubmit={handleDateCheck} className="space-y-8">
              <div>
                <label className="block text-xs tracking-widest uppercase font-medium text-sage-800 mb-3">Pilih Paket Pernikahan</label>
                <select 
                  required
                  className="w-full bg-primary-50/50 border border-primary-200 rounded-sm px-5 py-4 text-sage-800 font-light focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors appearance-none"
                  value={formData.packageId}
                  onChange={e => setFormData({...formData, packageId: e.target.value})}
                >
                  <option value="">-- Silakan Pilih --</option>
                  {packages.map(pkg => (
                    <option key={pkg.id} value={pkg.id}>{pkg.name} - {formatRp(pkg.price)}</option>
                  ))}
                </select>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-xs tracking-widest uppercase font-medium text-sage-800 mb-3">Estimasi Tanggal</label>
                  <input 
                    type="date"
                    required
                    className="w-full bg-primary-50/50 border border-primary-200 rounded-sm px-5 py-4 text-sage-800 font-light focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors"
                    value={formData.eventDate}
                    onChange={e => setFormData({...formData, eventDate: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs tracking-widest uppercase font-medium text-sage-800 mb-3">Lokasi / Kota</label>
                  <input 
                    type="text"
                    required
                    placeholder="Contoh: Jakarta Selatan"
                    className="w-full bg-primary-50/50 border border-primary-200 rounded-sm px-5 py-4 text-sage-800 font-light focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors"
                    value={formData.location}
                    onChange={e => setFormData({...formData, location: e.target.value})}
                  />
                </div>
              </div>

              {dateError && (
                <div className="p-5 bg-red-50 border border-red-100 text-red-800 rounded-sm text-sm text-center font-light">
                  {dateError}
                </div>
              )}

              <button 
                type="submit"
                disabled={isCheckingDate}
                className="w-full bg-sage-900 border border-transparent rounded-sm py-5 px-4 text-xs tracking-widest uppercase font-medium text-white hover:bg-sage-800 disabled:opacity-70 transition-colors mt-4"
              >
                {isCheckingDate ? 'Memproses...' : 'Cek Ketersediaan'}
              </button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleSubmit} className="space-y-10">
              <div className="grid md:grid-cols-5 gap-12">
                <div className="md:col-span-3 space-y-8">
                  <h3 className="text-2xl font-serif text-sage-900">Informasi Pemesan</h3>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-xs tracking-widest uppercase font-medium text-sage-800 mb-3">Nama Lengkap</label>
                      <input 
                        type="text" required
                        className="w-full bg-primary-50/50 border border-primary-200 rounded-sm px-5 py-4 text-sage-800 font-light focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors"
                        value={formData.name}
                        onChange={e => setFormData({...formData, name: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-xs tracking-widest uppercase font-medium text-sage-800 mb-3">Nomor WhatsApp</label>
                      <input 
                        type="tel" required
                        className="w-full bg-primary-50/50 border border-primary-200 rounded-sm px-5 py-4 text-sage-800 font-light focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors"
                        value={formData.phone}
                        onChange={e => setFormData({...formData, phone: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-xs tracking-widest uppercase font-medium text-sage-800 mb-3">Email</label>
                      <input 
                        type="email" required
                        className="w-full bg-primary-50/50 border border-primary-200 rounded-sm px-5 py-4 text-sage-800 font-light focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors"
                        value={formData.email}
                        onChange={e => setFormData({...formData, email: e.target.value})}
                      />
                    </div>
                  </div>
                </div>

                <div className="md:col-span-2 bg-primary-50 rounded-sm p-8 border border-primary-200 flex flex-col">
                  <h3 className="text-xl font-serif text-sage-900 mb-8">Ringkasan</h3>
                  
                  <div className="mb-6">
                    <p className="text-sage-500 text-xs tracking-widest uppercase mb-2">Paket</p>
                    <p className="text-sage-900 font-medium mb-1">{selectedPackage?.name}</p>
                    <p className="text-lg font-serif text-sage-800">{formatRp(selectedPackage?.price || 0)}</p>
                  </div>

                  <div className="mb-8">
                    <label className="block text-sage-500 text-xs tracking-widest uppercase mb-3">Kode Promo</label>
                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        placeholder="Misal: PROMO20"
                        className="flex-1 bg-white border border-primary-200 rounded-sm px-4 py-3 text-sage-800 text-sm focus:outline-none focus:border-primary-400"
                        value={formData.promoCode}
                        onChange={e => setFormData({...formData, promoCode: e.target.value})}
                      />
                      <button type="button" onClick={handleApplyPromo} className="bg-primary-200 text-sage-800 px-4 py-3 rounded-sm text-xs font-semibold uppercase tracking-wider hover:bg-primary-300 transition-colors">Cek</button>
                    </div>
                    {discountInfo && (
                      <p className={`mt-3 text-sm font-light ${discountInfo.amount > 0 ? 'text-primary-700' : 'text-red-600'}`}>
                        {discountInfo.msg}
                      </p>
                    )}
                  </div>

                  <div className="mt-auto border-t border-primary-200 pt-6 space-y-3">
                    <div className="flex justify-between text-sage-600 text-sm">
                      <span>Subtotal</span>
                      <span>{formatRp(selectedPackage?.price || 0)}</span>
                    </div>
                    {discountInfo && discountInfo.amount > 0 && (
                      <div className="flex justify-between text-primary-700 text-sm">
                        <span>Diskon</span>
                        <span>- {formatRp(discountInfo.amount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between items-center pt-4 border-t border-primary-200 mt-4">
                      <span className="text-sage-900 font-medium text-sm uppercase tracking-wider">Total</span>
                      <span className="text-xl font-serif text-sage-900">{formatRp(finalPrice)}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col-reverse sm:flex-row gap-4 pt-6">
                <button 
                  type="button" 
                  onClick={() => setStep(1)}
                  className="sm:w-1/3 bg-transparent border border-sage-800 rounded-sm py-4 text-xs tracking-widest uppercase font-medium text-sage-800 hover:bg-primary-50 transition-colors"
                >
                  Kembali
                </button>
                <button 
                  type="submit"
                  className="sm:w-2/3 bg-sage-900 border border-transparent rounded-sm py-4 text-xs tracking-widest uppercase font-medium text-white hover:bg-sage-800 transition-colors"
                >
                  Konfirmasi Reservasi
                </button>
              </div>
            </form>
          )}

        </div>
      </div>
    </section>
  );
}
