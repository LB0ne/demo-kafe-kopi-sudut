/* =====================================================
   SEMUA DATA DI BAWAH FIKTIF (nama, alamat, nomor, testimoni). Ganti dengan data kafemu.
   EDIT DI SINI SAJA. Bagian bawah tidak perlu diubah.
   Ganti teks di antara tanda kutip "...".
   Gambar contoh ada di folder img. Ganti dengan foto asli (jpg/png) lalu tulis nama filenya.
   Foto: taruh file di folder yang sama, tulis nama filenya, mis. "hero.jpg"

   MENAMBAH DATA: salin SATU baris, tempel di bawahnya, ganti isinya. Otomatis muncul di website.
   (berlaku untuk keunggulan, promo, galeri, testimoni, menu, faq). Hapus baris = hapus dari website.
   ===================================================== */
const CONFIG = {
  nama: "Kopi Sudut",
  sapaan: "Selamat datang di kafe kami",
  tagline: "Kopi enak, tempat nyaman, harga bersahabat.",
  deskripsiHero: "Tempat nongkrong untuk kerja, ngobrol, atau sekadar istirahat. Pesan dari HP, kami siapkan.",
  whatsapp: "628xxxxxxxxxxx",          // GANTI dengan nomor kafe. Awali 62, tanpa + dan tanpa spasi
  instagram: "https://instagram.com/kopisudut",
  alamat: "Jl. Contoh No. 12, dekat Lapangan Merdeka, Medan",   // alamat FIKTIF (contoh)
  mapsLink: "https://www.google.com/maps/search/?api=1&query=Lapangan+Merdeka+Medan",
  mapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d254832.60235551122!2d98.5046794577562!3d3.642271471476495!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x303131cc1c3eb2fd%3A0x23d431c8a6908262!2sMedan%2C%20Kota%20Medan%2C%20Sumatera%20Utara!5e0!3m2!1sid!2sid!4v1796965329110!5m2!1sid!2sid",
  fotoHero: "img/foto-01.jpg", fotoTentang: "img/foto-02.jpg",   // ganti dengan foto asli, mis. "hero.jpg"
  tentangJudul: "Cerita kami",
  tentang: [
    "Kopi Sudut dibuka untuk satu alasan: menyediakan tempat yang enak untuk duduk lama tanpa merasa diburu.",
    "Biji kopi kami dari petani Sumatera, disangrai segar tiap minggu. Makanannya dibuat harian di dapur sendiri."
  ],
  jam: { // format "buka-tutup" 24 jam, isi "tutup" bila libur
    Senin:"08:00-22:00", Selasa:"08:00-22:00", Rabu:"08:00-22:00", Kamis:"08:00-22:00",
    Jumat:"08:00-23:00", Sabtu:"08:00-23:00", Minggu:"09:00-22:00"
  },
  keunggulan: [
    ["WiFi kencang","Cocok untuk kerja dan kuliah."],
    ["Banyak colokan","Hampir setiap meja punya colokan."],
    ["Area nyaman","Indoor ber-AC dan area semi-outdoor."],
    ["Harga ramah","Mulai Rp15 ribu per minuman."]
  ],
  promoJudul: "Promo dan event",
  promoSub: "Lagi ada yang spesial. Sebut promonya ke kasir atau tanya lewat WhatsApp.",
  promo: [ // satu baris = satu kartu promo.
    // event = nama momen, periode = kapan berlaku (boleh ""), tombol = tulisan tombol (boleh dihapus)
    // ilustrasi: "natal", "kopi", "tahunbaru", "hati"   |   warna: "merah", "coklat", "biru", "ungu", "hijau"
    { event:"Natal & Akhir Tahun", judul:"Paket Natal Hangat", periode:"20 Des 2026 – 3 Jan 2027", teks:"2 minuman + 1 camilan hanya Rp55 ribu. Pas untuk kumpul bareng keluarga dan teman.", tombol:"Pesan paket Natal", ilustrasi:"natal", warna:"merah" },
    { event:"Promo mingguan", judul:"Kopi Susu Dapat Bonus", periode:"Setiap Senin – Kamis", teks:"Beli 2 kopi susu, gratis 1 roti bakar.", tombol:"Tanya promo", ilustrasi:"kopi", warna:"coklat" }
  ],
  galeri: ["img/foto-03.jpg","img/foto-04.jpg","img/foto-05.jpg","img/foto-06.jpg","img/foto-07.jpg","img/foto-08.jpg"],            // nama file foto, mis. "g1.jpg"
  testimoni: [ // isi teks, lalu nama. Berjalan otomatis seperti pita bergerak.
    ["Tempatnya tenang, kopinya pas. Sudah langganan kerja di sini.","Rina, freelancer"],
    ["Menu gampang dilihat dan pesan lewat WA cepat.","Dimas, mahasiswa"],
    ["Cocok buat meeting kecil. Stafnya ramah.","Sari, pemilik usaha"],
    ["WiFi-nya stabil, colokan ada di mana-mana. Betah sampai malam.","Bagas, programmer"],
    ["Kopi susunya enak, tidak terlalu manis. Roti bakarnya juara.","Putri, karyawan"],
    ["Suasananya hangat, pas buat ngobrol santai bareng teman lama.","Andre, fotografer"],
    ["Pesan lewat WhatsApp, sampai di sana tinggal ambil. Praktis sekali.","Melati, ibu rumah tangga"]
  ],
  menu: [ // kategori, nama, deskripsi, harga (angka), foto, [opsional] 1 = stiker Best seller
    ["Kopi","Kopi Susu Sudut","Espresso, susu segar, gula aren.",22000,"img/foto-09.jpg",1],
    ["Kopi","Americano","Espresso dan air, bersih dan tegas.",18000,"img/foto-10.jpg"],
    ["Kopi","Latte","Espresso dengan susu lembut.",25000,"img/foto-11.jpg",1],
    ["Kopi","Kopi Sumatera V60","Seduh manual, biji pilihan.",28000,"img/foto-12.jpg"],
    ["Non-kopi","Matcha Latte","Matcha, susu, sedikit manis.",26000,"img/foto-13.jpg"],
    ["Non-kopi","Coklat Panas","Coklat pekat dan hangat.",22000,"img/foto-14.jpg"],
    ["Non-kopi","Teh Lemon","Teh dingin segar.",16000,"img/foto-15.jpg"],
    ["Makanan","Nasi Goreng Kampung","Telur, ayam suwir, kerupuk.",28000,"img/foto-16.jpg",1],
    ["Makanan","Mie Goreng Spesial","Mie, sayur, telur.",26000,"img/foto-17.jpg"],
    ["Camilan","Roti Bakar Coklat Keju","Roti tebal, coklat, keju.",20000,"img/foto-18.jpg",1],
    ["Camilan","Kentang Goreng","Renyah, dengan saus pilihan.",18000,"img/foto-19.jpg"],
    ["Camilan","Pisang Goreng Madu","Hangat dan manis.",16000,"img/foto-20.jpg"]
  ],
  faq: [
    ["Apakah bisa reservasi?","Bisa. Kirim pesan WhatsApp dengan jumlah orang dan jam kedatangan."],
    ["Apakah ada parkir?","Ada parkir motor dan mobil di depan kafe."],
    ["Pembayaran apa saja yang diterima?","Tunai, QRIS, dan transfer bank."],
    ["Bisa pesan antar?","Bisa lewat WhatsApp untuk area sekitar kafe."]
  ],
  deskripsiFooter: "Kopi Sumatera, makanan harian, dan sudut yang nyaman.",   // singkat saja
  pembayaran: "Tunai, QRIS, dan transfer bank",
  pesanPembuka: "Halo, saya mau pesan:"
};
