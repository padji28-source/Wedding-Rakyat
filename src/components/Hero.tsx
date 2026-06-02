import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative bg-primary-50 min-h-screen flex items-center pt-20 overflow-hidden">
      <div 
        className="absolute inset-0 z-0 bg-fixed bg-cover bg-center"
        style={{ backgroundImage: `url('https://instagram.fcgk27-1.fna.fbcdn.net/v/t51.82787-15/572598297_18369293113157101_4027628111929089098_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=101&ig_cache_key=Mzc1NDkxMTA5ODA0MzgxOTg5OA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkZFRUQueHBpZHMuOTkyLnNkci5yZWd1bGFyX3Bob3RvLkMzIn0%3D&_nc_ohc=4_Arml845a8Q7kNvwGw03pf&_nc_oc=Adogowoy7--VukQf36rXCXUIoU4xY3Wy7CMTfWLbzqLfkiDPSCMWh8s8lKtAzza_AKE&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fcgk27-1.fna&_nc_gid=I4K4l3qloOnpvoEFqeATqQ&_nc_ss=7a22e&oh=00_Af_qmoEBqSBvBDW_6j3Jbs_RCLzROePrWtrR3r86Xdf3_A&oe=6A241C76')` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-primary-50/95 via-primary-50/70 to-primary-50"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <span className="inline-block uppercase tracking-[0.2em] text-primary-700 text-xs font-semibold mb-6">
            Merayakan Momen Terbaik Anda
          </span>
          <h1 className="text-5xl md:text-7xl font-serif text-sage-900 leading-tight mb-6">
            Pernikahan Impian,<br/>
            <span className="italic font-light text-primary-600">Simpel & Terjangkau.</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-sage-700 mb-12 font-light leading-relaxed">
            Platform digital pertama di Indonesia yang menyediakan paket pernikahan transparan, antiribet, dan sesuai budget. Wujudkan pesta meriah dengan sentuhan elegansi yang tak terlupakan.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a href="#katalog" className="inline-flex items-center justify-center gap-3 px-8 py-4 text-xs tracking-widest uppercase text-white bg-sage-800 hover:bg-sage-900 transition-all rounded-sm shadow-sm">
              Lihat Katalog
              <ArrowRight className="w-4 h-4" />
            </a>
            <a href="#promo" className="inline-flex items-center justify-center gap-3 px-8 py-4 text-xs tracking-widest uppercase text-sage-900 bg-transparent border border-sage-800 hover:bg-sage-800 hover:text-white transition-all rounded-sm">
              Promo Spesial
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
