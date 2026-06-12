"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function HmdsiPage() {
    const doodleBorderStyle = {
        borderRadius: "2% 98% 3% 97% / 96% 2% 98% 4%",
        border: "1.5px solid black"
    };

    // Data Perjalanan di HMDSI (Total 7 Step)
    const hmdsiJourney = [
        {
            id: 1,
            year: "2024",
            role: "Staff of Internal Affairs",
            proker: "Project Officer: 'Inaugurasi D3SI'",
            desc: "Langkah pertama saya di HMDSI. Di sini saya belajar dasar-dasar birokrasi kampus, kerja sama tim, dan mengeksekusi program kerja pertama saya sebagai Project Officer untuk acara penyambutan mahasiswa baru.",
            img: "https://images.pexels.com/photos/3182750/pexels-photo-3182750.jpeg?auto=compress&cs=tinysrgb&w=1200",
            alignment: "self-start" // Kiri
        },
        // --- MULAI DARI SINI: 5 KEGIATAN SEBAGAI KADIV ---
        {
            id: 2,
            year: "2024",
            role: "Head of Division (Kadiv)",
            proker: "[ NAMA PROKER KE-1 DI SINI ]",
            desc: "Pengalaman pertama dipercaya memimpin divisi. Fokus utama saya di kegiatan ini adalah memastikan [Tulis tujuan proker di sini], serta me-manage anggota divisi agar bekerja sesuai target waktu.",
            img: "https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=1200",
            alignment: "self-end" // Kanan
        },
        {
            id: 3,
            year: "2024",
            role: "Head of Division (Kadiv)",
            proker: "[ NAMA PROKER KE-2 DI SINI ]",
            desc: "Di proker kedua ini, saya menangani [Tulis tantangan proker di sini]. Berbekal pengalaman sebelumnya, saya mencoba menerapkan strategi komunikasi yang lebih baik dalam divisi.",
            img: "https://images.pexels.com/photos/3182781/pexels-photo-3182781.jpeg?auto=compress&cs=tinysrgb&w=1200",
            alignment: "self-start" // Kiri
        },
        {
            id: 4,
            year: "2025",
            role: "Head of Division (Kadiv)",
            proker: "[ NAMA PROKER KE-3 DI SINI ]",
            desc: "Proker ini berskala lebih besar. Sebagai Ketua Divisi, saya harus memastikan kolaborasi eksternal berjalan lancar dan melakukan problem-solving secara cepat di lapangan.",
            img: "https://images.pexels.com/photos/2881232/pexels-photo-2881232.jpeg?auto=compress&cs=tinysrgb&w=1200",
            alignment: "self-end" // Kanan
        },
        {
            id: 5,
            year: "2025",
            role: "Head of Division (Kadiv)",
            proker: "[ NAMA PROKER KE-4 DI SINI ]",
            desc: "Fokus pada pengembangan internal mahasiswa. Saya memimpin tim untuk merancang kurikulum kegiatan yang interaktif dan bermanfaat bagi peserta dari angkatan 2024.",
            img: "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1200",
            alignment: "self-start" // Kiri
        },
        {
            id: 6,
            year: "2025",
            role: "Head of Division (Kadiv)",
            proker: "[ NAMA PROKER KE-5 DI SINI ]",
            desc: "Program kerja penutup saya sebagai Kadiv sebelum akhirnya naik jabatan. Di sini kepemimpinan saya benar-benar diuji untuk menyukseskan acara puncak himpunan.",
            img: "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=1200",
            alignment: "self-end" // Kanan
        },
        // --- AKHIR 5 KEGIATAN KADIV ---
        {
            id: 7,
            year: "2025 - Present",
            role: "Vice Chairman (Wakahim)",
            proker: "Strategic Oversight & Organizational Direction",
            desc: "Puncak perjalanan saya. Sekarang saya bertanggung jawab mengawasi seluruh jalannya organisasi, menjadi partner diskusi strategis Ketua Himpunan, dan menjembatani aspirasi mahasiswa D3SI dengan pihak program studi.",
            img: "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1200",
            alignment: "mx-auto" // Puncak (Tengah)
        }
    ];

    return (
        <div className="min-h-screen flex flex-col bg-white text-black font-sans relative overflow-x-hidden">

            {/* HEADER */}
            <header className="border-b border-black flex justify-center items-center px-6 py-4 relative z-10 bg-white">
                <div className="font-semibold tracking-[0.2em] text-[11px] uppercase text-center text-black">
                    Mochamad Yoga Nofan N
                </div>
            </header>

            {/* NAVBAR */}
            <nav className="border-b border-black flex md:flex-wrap md:justify-center overflow-x-auto whitespace-nowrap gap-x-8 md:gap-x-12 px-6 py-3 text-[10px] tracking-[0.15em] uppercase text-gray-800 font-medium [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] relative z-10 bg-white">
                <Link href="/" className="relative group hover:text-black transition-colors duration-300">
                    All
                    <span className="absolute -bottom-1 left-1/2 w-0 h-[1px] bg-black transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                </Link>
                <Link href="/social-media" className="relative group hover:text-black transition-colors duration-300">
                    Social Media
                    <span className="absolute -bottom-1 left-1/2 w-0 h-[1px] bg-black transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                </Link>
                <Link href="/course" className="relative group hover:text-black transition-colors duration-300">
                    Course
                    <span className="absolute -bottom-1 left-1/2 w-0 h-[1px] bg-black transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                </Link>
                <Link href="/experience" className="relative group hover:text-black transition-colors duration-300">
                    Experience
                    <span className="absolute -bottom-1 left-1/2 w-0 h-[1px] bg-black transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                </Link>

                {/* Active Line pada menu HMDSI */}
                <Link href="/hmdsi" className="relative group text-black transition-colors duration-300">
                    HMDSI
                    <span className="absolute -bottom-1 left-0 w-full h-[1px] bg-black"></span>
                </Link>

                <Link href="/synertia" className="relative group hover:text-black transition-colors duration-300">
                    Synertia
                    <span className="absolute -bottom-1 left-1/2 w-0 h-[1px] bg-black transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                </Link>
                <Link href="/programming" className="relative group hover:text-black transition-colors duration-300">
                    Programming
                    <span className="absolute -bottom-1 left-1/2 w-0 h-[1px] bg-black transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                </Link>
                <Link href="/3d" className="relative group hover:text-black transition-colors duration-300">
                    3D
                    <span className="absolute -bottom-1 left-1/2 w-0 h-[1px] bg-black transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                </Link>
                <Link href="/github" className="relative group hover:text-black transition-colors duration-300">
                    Github
                    <span className="absolute -bottom-1 left-1/2 w-0 h-[1px] bg-black transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                </Link>
            </nav>

            {/* MAIN CONTENT */}
            <main className="flex-1 flex flex-col pt-16 md:pt-24 pb-32 px-6 md:px-12 w-full max-w-[90rem] mx-auto relative">

                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-24 text-center border-b border-gray-300 pb-10 max-w-4xl mx-auto w-full"
                >
<h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6 uppercase">
  HMDSI <br /><span className="text-[#000080]">Chronicles</span>
</h1>
                    <p className="text-gray-600 tracking-[0.2em] text-xs md:text-sm uppercase font-medium leading-loose">
                        From executing programs as a Staff member, <br /> leading 5 different divisions, to steering the ship as Vice Chairman.
                    </p>
                </motion.div>

                {/* Latar Belakang Garis ZigZag (Desain Background) */}
                <div className="hidden lg:block absolute top-[400px] bottom-[200px] left-1/2 w-full -translate-x-1/2 pointer-events-none opacity-20 -z-10">
                    <svg width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 100 100">
                        {/* Membuat lebih banyak patahan zig-zag karena sekarang ada 7 item */}
                        <path d="M20,5 L80,20 L20,35 L80,50 L20,65 L80,80 L50,95" fill="none" stroke="black" strokeWidth="0.5" strokeDasharray="2 2" />
                    </svg>
                </div>

                {/* List Perjalanan */}
                <div className="flex flex-col gap-24 w-full">
                    {hmdsiJourney.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className={`w-full lg:w-4/5 flex flex-col ${item.alignment} group`}
                        >
                            <div className="flex flex-col xl:flex-row gap-8 xl:gap-12 bg-white p-6 md:p-10 hover:shadow-xl transition-all duration-500" style={doodleBorderStyle}>

                                <div className="w-full xl:w-3/5 h-[300px] md:h-[400px] overflow-hidden border-2 border-black relative" style={doodleBorderStyle}>
                                    <img
                                        src={item.img}
                                        alt={`Yoga as ${item.role}`}
                                        className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105"
                                    />
                                    <div className="absolute top-4 left-4 bg-black text-white px-4 py-2 text-[10px] font-bold tracking-widest uppercase" style={{ borderRadius: '255px 15px 225px 15px/15px 225px 15px 255px' }}>
                                        {item.year}
                                    </div>
                                </div>

                                <div className="w-full xl:w-2/5 flex flex-col justify-center">
                                    <h3 className="text-navy text-[10px] font-bold tracking-[0.2em] uppercase mb-2">
                                        Step 0{index + 1}
                                    </h3>
                                    <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-4 leading-none">
                                        {item.role}
                                    </h2>
                                    <div className="inline-block bg-gray-100 text-black px-4 py-2 text-[10px] uppercase font-bold tracking-widest mb-6 w-fit border border-gray-300" style={doodleBorderStyle}>
                                        {item.proker}
                                    </div>
                                    <p className="text-sm md:text-base text-gray-600 font-light leading-relaxed">
                                        {item.desc}
                                    </p>
                                </div>

                            </div>
                        </motion.div>
                    ))}
                </div>

            </main>
        </div>
    );
}