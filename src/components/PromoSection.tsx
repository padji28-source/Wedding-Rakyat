import { Ticket } from 'lucide-react';
import { useAdmin } from '../admin/AdminContext';

export default function PromoSection() {
  const { promos } = useAdmin();
  const activePromos = promos.filter(p => p.status === 'active');

  if (activePromos.length === 0) return null;

  return (
    <section id="promo" className="py-24 bg-primary-100/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/3">
            <h2 className="text-3xl md:text-4xl font-serif text-sage-900 mb-6">Promo Spesial</h2>
            <div className="w-12 h-px bg-primary-400 mb-6"></div>
            <p className="text-sage-700 font-light leading-relaxed mb-6">
              Manfaatkan penawaran eksklusif kami untuk mewujudkan pernikahan impian dengan nilai terbaik. Persediaan promo terbatas.
            </p>
          </div>
          
          <div className="md:w-2/3 grid sm:grid-cols-2 gap-6 w-full">
            {activePromos.map((promo) => (
              <div key={promo.id} className="bg-primary-50 rounded-sm p-8 shadow-sm border border-primary-200 flex flex-col relative overflow-hidden group hover:border-primary-300 transition-colors">
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary-100 rounded-full opacity-50 z-0 group-hover:scale-110 transition-transform duration-500"></div>
                <div className="mb-6 z-10">
                  <Ticket className="w-8 h-8 text-primary-600 mb-4" strokeWidth={1.5} />
                  <div className="inline-block bg-white text-sage-900 text-xs tracking-[0.2em] uppercase font-bold px-4 py-2 rounded-sm border border-primary-200 mb-4">
                    {promo.code}
                  </div>
                  <p className="text-sage-800 font-serif text-lg">
                    Diskon {promo.discount} untuk semua paket!
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
