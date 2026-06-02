import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

const PORT = 3000;
const DB_FILE = path.join(process.cwd(), 'database.json');

// Default initial data
const defaultData = {
  packages: [
    { 
      id: 1, 
      name: 'Paket Intimate', 
      slug: 'paket-intimate', 
      description: 'Cocok untuk acara kecil dan intim dengan keluarga terdekat.', 
      price: 15000000, 
      imageUrl: '1.jpg',
      images: ['1.jpg'],
      facilities: ['Dekorasi minimalis', 'Makeup Artist (MUA)', 'Dokumentasi foto', 'Katering 50 porsi']
    },
    { 
      id: 2, 
      name: 'Paket Classic', 
      slug: 'paket-classic', 
      description: 'Pilihan favorit untuk resepsi pernikahan standar yang elegan.', 
      price: 35000000, 
      imageUrl: '2.jpg',
      images: ['2.jpg'],
      facilities: ['Area pelaminan 6 meter', 'Lampu hias', 'Video Cinematic', 'Musik Akustik', 'Katering 200 porsi']
    },
    { 
      id: 3, 
      name: 'Paket Grand', 
      slug: 'paket-grand', 
      description: 'Acara meriah dan tak terlupakan dengan kapasitas besar (sampai 1000 porsi).', 
      price: 75000000, 
      imageUrl: '3.jpg', 
      images: ['3.jpg'],
      facilities: ['Dekorasi pelaminan 10+ meter', 'MC Profesional', 'Live Band', 'Wedding Car', 'Sovenir 500 pcs', 'Katering 500 porsi']
    }
  ],
  promos: [
    { id: 1, code: 'NEWYEAR26', discount: 'Rp 2.000.000', type: 'fixed', maxUses: 50, used: 12, validUntil: '2026-12-31', status: 'active' },
    { id: 2, code: 'WEDDING20', discount: '20%', type: 'percentage', maxUses: 10, used: 10, validUntil: '2026-01-31', status: 'exhausted' }
  ],
  bookings: [
    { id: 'WR-1001', client: 'Andika & Rina', package: 'Paket Classic', date: '2026-08-15', status: 'confirmed', amount: 35000000, amountString: 'Rp 35.000.000' },
    { id: 'WR-1002', client: 'Budi & Sari', package: 'Paket Intimate', date: '2026-08-10', status: 'pending_dp', amount: 15000000, amountString: 'Rp 15.000.000' },
    { id: 'WR-1003', client: 'Chandra & Maya', package: 'Paket Grand', date: '2026-08-22', status: 'completed', amount: 75000000, amountString: 'Rp 75.000.000' }
  ]
};

// Initialize or read DB
function readDb() {
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify(defaultData, null, 2));
    return defaultData;
  }
  try {
    const data = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    console.error("Error reading db:", err);
    return defaultData;
  }
}

function writeDb(data: any) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

let db = readDb();

async function startServer() {
  const app = express();
  
  app.use(express.json());

  // API Routes
  app.get('/api/packages', (req, res) => res.json(db.packages));
  app.post('/api/packages', (req, res) => {
    db.packages = req.body;
    writeDb(db);
    res.json({ success: true });
  });

  app.get('/api/promos', (req, res) => res.json(db.promos));
  app.post('/api/promos', (req, res) => {
    db.promos = req.body;
    writeDb(db);
    res.json({ success: true });
  });

  app.get('/api/bookings', (req, res) => res.json(db.bookings));
  app.post('/api/bookings', (req, res) => {
    db.bookings = req.body;
    writeDb(db);
    res.json({ success: true });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
