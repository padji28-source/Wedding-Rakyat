import { Package, Promo } from './types';

export const packages: Package[] = [
  {
    id: 1,
    name: 'Paket Nikah Intimate',
    slug: 'paket-nikah-intimate',
    description: 'Pilihan tepat untuk pernikahan hangat dan intim dengan keluarga terdekat. Cocok untuk acara di rumah atau venue kecil (Kapasitas 100 Tamu).',
    price: 15000000,
    facilities: [
      'Dekorasi Pelaminan Minimalis (3M)',
      'Rias & Busana Pengantin (1x Ganti)',
      'Katering 100 Porsi (Menu Standard)',
      'Dokumentasi Foto 1 Album',
      'MC & Sound System Basic'
    ],
    imageUrl: '/1.jpg'
  },
  {
    id: 2,
    name: 'Paket Rakyat Meriah',
    slug: 'paket-rakyat-meriah',
    description: 'Paket favorit untuk pesta meriah dengan harga bersahabat. Pas untuk merayakan momen bahagiamu dengan kerabat luas (Kapasitas 500 Tamu).',
    price: 35000000,
    facilities: [
      'Dekorasi Pelaminan Eksklusif (6M)',
      'Rias & Busana Pengantin (3x Ganti) + Rias Orang Tua',
      'Katering 500 Porsi (Menu Pilihan + 2 Gubukan)',
      'Dokumentasi Foto & Video Cinematic',
      'MC, Live Entertainment & Sound System Pro',
      'Tenda & Kursi Futura 100 pcs'
    ],
    imageUrl: '/2.jpg'
  },
  {
    id: 3,
    name: 'Paket Sultan Keraton',
    slug: 'paket-sultan-keraton',
    description: 'Pernikahan impian bergaya mewah tanpa membuat dompet menangis. Solusi all-in untuk tamu undangan besar (Kapasitas 1000 Tamu).',
    price: 65000000,
    facilities: [
      'Dekorasi Pelaminan Premium Custom (8M+)',
      'Rias & Busana Pengantin Premium Custom',
      'Katering 1000 Porsi (Menu VIP + 5 Gubukan)',
      'Dokumentasi Foto & Video Cinematic Drone',
      'MC Artis Lokal & Full Band Entertainment',
      'Wedding Organizer Full Team'
    ],
    imageUrl: '/3.jpg'
  },
  {
    id: 4,
    name: 'Paket Gedung Elegan',
    slug: 'paket-gedung-elegan',
    description: 'Bebaskan diri dari repotnya mengurus persiapan gedung. Sudah termasuk sewa venue rekanan kami untuk 800 Tamu undangan.',
    price: 85000000,
    facilities: [
      'Sewa Gedung Rekanan & Kebersihan',
      'Dekorasi Gedung Mewah Modern',
      'Katering 800 Porsi Premium',
      'Rias, Busana, dan Perhiasan Pengantin',
      'Dokumentasi Komplit & Album Kolase',
      'Entertainment Spesial'
    ],
    imageUrl: '/4.jpg'
  },
  {
    id: 5,
    name: 'Paket Outdoor Rustic',
    slug: 'paket-outdoor-rustic',
    description: 'Konsep pernikahan menyatu dengan alam. Bernuansa hangat dengan sentuhan dekorasi kayu dan lampu gantung (Kapasitas 300 Tamu).',
    price: 45000000,
    facilities: [
      'Dekorasi Rustic / Garden Party',
      'MUA & Gaun Pengantin Internasional',
      'Katering 300 Porsi Casual Menu',
      'Fotografi & Videografi',
      'Acoustic Live Band',
      'Tenda Transparan Full Set'
    ],
    imageUrl: '/5.jpg'
  },
  {
    id: 6,
    name: 'Paket Halal Spesial',
    slug: 'paket-halal-spesial',
    description: 'Dirancang khusus dengan prinsip keislaman. Dekorasi elegan tertutup dan pembagian area terpisah untuk Ikhwan dan Akhwat (Kapasitas 600 Tamu).',
    price: 50000000,
    facilities: [
      'Skat Dekoratif Pemisah Ruangan',
      'Katering Halal Sertifikasi MUI Pilihan',
      'Rias & Busana Syar\'i',
      'Nasyid atau Hadroh Entertainment',
      'Staff Acara 100% Akhwat & Ikhwan Lengkap',
      'Dokumentasi Fotografer Khusus'
    ],
    imageUrl: '/6.jpg'
  }
];

export const promos: Promo[] = [
  {
    id: 1,
    code: 'MERDEKA50',
    discountType: 'fixed',
    discountValue: 5000000,
    description: 'Potongan Langsung 5 Juta untuk Semua Paket!'
  },
  {
    id: 2,
    code: 'WEDDINGMURAH',
    discountType: 'percentage',
    discountValue: 10,
    description: 'Diskon 10% Hingga Maksimal 2 Juta'
  }
];
