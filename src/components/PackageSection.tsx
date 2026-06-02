import { useState, useEffect } from 'react';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAdmin } from '../admin/AdminContext';

const ImageSlider = ({ images, fallback }: { images?: string[], fallback: string }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const displayImages = images && images.length > 0 ? images : [fallback];

  useEffect(() => {
    if (displayImages.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % displayImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [displayImages.length]);

  return (
    <div className="w-full h-full relative group/slider">
      <AnimatePresence initial={false}>
        <motion.img
          key={currentIndex}
          src={displayImages[currentIndex]}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
        />
      </AnimatePresence>
      
      {displayImages.length > 1 && (
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-10">
          {displayImages.map((_, idx) => (
            <div 
              key={idx} 
              className={`w-1.5 h-1.5 rounded-full transition-all ${idx === currentIndex ? 'bg-white w-4' : 'bg-white/50'}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default function PackageSection() {
  const { packages } = useAdmin();
  
  const formatRupiah = (number: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(number);
  };

  return (
    <section id="katalog" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-serif text-sage-900 mb-6">Katalog Pilihan</h2>
          <div className="w-16 h-px bg-primary-400 mx-auto mb-6"></div>
          <p className="text-lg text-sage-600 max-w-2xl mx-auto font-light">
            Harga transparan tanpa biaya tersembunyi. Didukung fasilitas lengkap untuk menyempurnakan hari istimewa Anda.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.7 }}
              className="flex flex-col bg-primary-50 rounded-sm overflow-hidden group border border-primary-100/50 shadow-sm hover:shadow-md transition-all"
            >
              <div className="h-72 overflow-hidden relative">
                <ImageSlider images={pkg.images} fallback={pkg.imageUrl} />
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <h3 className="text-2xl font-serif text-sage-900 mb-3">{pkg.name}</h3>
                <p className="text-sage-600 mb-6 text-sm leading-relaxed font-light">{pkg.description}</p>
                <div className="mb-6">
                  <span className="text-2xl font-serif text-primary-700">{formatRupiah(pkg.price)}</span>
                </div>
                <div className="w-full h-px bg-primary-200 mb-6"></div>
                <ul className="space-y-4 mb-8 flex-1">
                  {pkg.facilities.map((facility, i) => (
                    <li key={i} className="flex gap-4 text-sage-800 items-start text-sm">
                      <Check className="w-4 h-4 text-primary-600 shrink-0 mt-0.5" />
                      <span className="font-light leading-relaxed">{facility}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#booking"
                  className="w-full text-center py-3.5 px-6 border border-sage-800 text-sage-800 text-xs tracking-widest uppercase font-medium hover:bg-sage-800 hover:text-white transition-colors"
                >
                  Pilih Paket
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
