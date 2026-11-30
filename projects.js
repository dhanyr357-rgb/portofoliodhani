/* =========================================================
   DATA PROJECT — EDIT DI SINI SAJA
   ---------------------------------------------------------
   - Tambah project : copy satu blok { ... }, tempel di bawahnya.
   - Hapus project  : hapus satu blok { ... } beserta komanya.
   - Ubah urutan    : pindahkan posisi blok. Yang paling atas tampil duluan.
   - Jumlah project di bagian "About" otomatis mengikuti isi daftar ini.

   Keterangan field:
   title        : judul project
   category     : jenis project (mis. "Poster Design", "UI/UX", "Web Design")
   year         : tahun (boleh dikosongkan: "")
   images       : daftar gambar. Gambar PERTAMA jadi thumbnail persegi,
                  sisanya muncul sebagai galeri kecil di jendela detail.
                  Isi dengan nama file gambar yang ada di folder yang sama.
   tools        : tools yang dipakai, contoh ["Figma", "Photoshop"]
   description  : deskripsi lengkap project. Pakai `...` (backtick) kalau
                  mau menulis lebih dari satu baris / paragraf.
   link         : (opsional) link ke project / prototype. Kosongkan "" kalau tidak ada.
   linkLabel    : (opsional) tulisan tombol link, mis. "Lihat Prototype"
   ========================================================= */

const PROJECTS = [
  {
    title: "Eco-Life E-Wallet",
    category: "Design Prototype Apps",
    year: "2025",
    thumbnail: "eco.png",
    images: ["UI HOME ECO.png", "UI KOPERASI ECO.png", "UI KURIR ECO.png",],
    tools: ["Figma"],
    description: `- Designed a high-fidelity mobile application prototype in Figma, featuring dozens of screens, interactive animations, and interconnected navigation flows.
- Designed key features including waste selling with scan functionality, a cooperative marketplace, QRIS and bank transfer payments, and an integrated landfill (TPA) location map.
- Created financial dashboards and transaction history interfaces to help families monitor their balances and track financial activities.`,
    link: "https://www.figma.com/design/pIInnx1wC073t5f8nfw0IB/PROTOTYPE-IMK?node-id=0-1&p=f&t=5zEk3lpSMB9OVQKp-0",
    linkLabel: "View Project on Figma"
  },
  {
    title: "LIBRA : Web Peminjaman Buku Perpustakaan",
    category: "Website Full-Stack Development",
    year: "2026",
    thumbnail: "LIBRA.png",
    images: ["login.jpeg", "pencarian.jpeg", "pinjam.jpeg", "profil.jpeg", "admin.jpeg", "kurir.jpeg"],
    tools: ["PHP, Laravel, PostgresSQL, JS, Tailwind CSS"],
    description: `- Developed a full-stack library management system using Laravel, implementing RESTful APIs and Laravel Sanctum for authentication and authorization.
- Built core functionalities including book borrowing, wishlists, office supply (ATK) purchases, complaint management, and invoice generation.
- Designed and developed responsive user interfaces for three distinct roles: User, Admin, and Courier, ensuring seamless workflows across the platform.`,
    link: "https://libra2-gold.vercel.app/",
    linkLabel: "Visit Website"
  },
  {
    title: "Anti-Judi Extension",
    category: "Web Design & Extension",
    year: "2025",
    thumbnail: "antijudol.png",
    images: ["webbb.png"],
    tools: ["Figma", "HTML", "CSS", "JS", "Chrome Extension API"],
    description: `Anti-Judi Extension is a browser extension designed to help users avoid online gambling websites by automatically blocking access to identified gambling-related domains. The project also features a dedicated landing page that introduces the extension, explains its features, and provides installation guidance for users.`,
    link: "https://anti-gambler.vercel.app/",
    linkLabel: "Visit Website"
  },
  {
    title: "Booking Online Barbershop",
    category: "Design Prototype Apps",
    year: "2025",
    thumbnail: "barber.png",
    images: ["Homee.png", "dashboard.png"],
    tools: ["Figma"],
    description: `Designed an online barbershop booking application that allows customers to discover nearby barbershops, explore available services, and schedule appointments effortlessly. The application features service categories, location-based barbershop discovery, and promotional offers, while also providing barbers with a more organized way to manage appointments and customer bookings.`,
    link: "https://www.figma.com/design/Du2Zf9paZuXBMd6g2q4VyN/ADS-UI?node-id=0-1&t=IlFQv2CXtiUKoTUk-1",
    linkLabel: "View Project on Figma"
  },
  {
    title: "Cinema Ticket Booking",
    category: "Design Prototype Apps",
    year: "2025",
    thumbnail: "cinema.png",
    images: ["berandabioskopp.png", "searchbioskop.png", "riwayatnonton.png", "profilbioskop.png"],
    tools: ["Figma"],
    description: `Designed an online cinema ticket booking platform that allows users to explore currently showing movies, access movie details, and purchase tickets seamlessly. The platform features movie discovery, showtime selection, interactive seat booking, food and beverage add-ons, order history, and digital payment integration through QRIS, providing users with a convenient and streamlined cinema booking experience.`,
    link: "https://www.figma.com/design/3Pw1z1UwdUdy8pcOqlK55x/Prototype-ADS?node-id=0-1&t=cOrrwe1hBC6G6Vjk-1",
    linkLabel: "View Project on Figma"
  },
  {
    title: "Coming Soon Startalk",
    category: "Poster Design",
    year: "2025",
    images: ["comingsoon.png"],
    tools: ["Canva"],
    description: `- Designed a promotional social media poster for StarTalk 2025, creating a visually engaging composition to build audience anticipation ahead of the event.
- Utilized Canva to develop the visual layout, typography, color combinations, and graphic elements while maintaining a cohesive event identity.`,
    link: "https://canva.link/f1jc3tz268000ur",
    linkLabel: "View Project"
  }
];
