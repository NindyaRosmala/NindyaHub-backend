const mongoose = require("mongoose");
const path = require('path');
// Memastikan dotenv membaca file .env di folder yang sama (server)
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

const Content = require("../models/Content");

// Panggil sesuai nama di .env kamu: MONGODB_URI
const mongoURI = process.env.MONGODB_URI;

async function seed() {
  try {
    console.log("------------------------------------------");
    console.log("Memulai proses Seeding...");
    
    if (!mongoURI) {
      throw new Error("Variabel MONGODB_URI tidak terbaca. Pastikan file .env sudah benar!");
    }

    // Koneksi ke Database Cloud
    await mongoose.connect(mongoURI);
    console.log("✅ Koneksi ke MongoDB Atlas Berhasil!");

    // Bersihkan data lama
    await Content.deleteMany({});
    console.log("🗑️  Data lama telah dihapus.");

    const dummyData = [
      {
        title: "DIY Rak Dinding Minimalis",
        description: "Tutorial membuat rak dari kayu bekas untuk pemula.",
        category: "Woodworking",
        type: "Read",
        thumbnail: "https://images.unsplash.com/photo-1594441312411-d007ca079496?auto=format&fit=crop&q=80&w=300",
        contentUrl: "Langkah-langkah: 1. Potong kayu, 2. Amplas halus, 3. Cat warna kayu.",
        updatedAt: new Date()
      },
      {
        title: "Dekorasi Kamar Aesthetic",
        description: "Cara pasang lampu tumblr dan hiasan dinding low budget.",
        category: "Decoration",
        type: "Video",
        thumbnail: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=300",
        contentUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        updatedAt: new Date()
      },
      {
        title: "Pot Tanaman Botol Bekas",
        description: "Ubah sampah plastik jadi pot tanaman hias yang cantik.",
        category: "Recycle",
        type: "Read",
        thumbnail: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&q=80&w=300",
        contentUrl: "Langkah: 1. Potong botol, 2. Lubangi bawahnya, 3. Warnai dengan cat akrilik.",
        updatedAt: new Date()
      },
      {
        title: "Organizer Meja Belajar",
        description: "Membuat tempat alat tulis dari kardus sereal.",
        category: "Recycle",
        type: "Video",
        thumbnail: "https://images.unsplash.com/photo-1591123120675-6f7f1aae0e5b?auto=format&fit=crop&q=80&w=300",
        contentUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        updatedAt: new Date()
      }
    ];

    // Masukkan data baru
    await Content.insertMany(dummyData);
    console.log("🚀 BERHASIL! 4 data DIY sudah masuk ke database nindyaplatform.");

  } catch (err) {
    console.error("❌ ERROR:", err.message);
  } finally {
    // Tutup koneksi
    mongoose.connection.close();
    console.log("🔌 Koneksi ditutup.");
    console.log("------------------------------------------");
  }
}

seed();