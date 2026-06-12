"use client";

import Link from 'next/link';
import { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';

export default function ExperiencePage() {
    // State untuk melacak kartu mana yang sedang dibuka (expanded)
    const [expandedId, setExpandedId] = useState<number | null>(null);

    const doodleBorderStyle = {
        borderRadius: "2% 98% 3% 97% / 96% 2% 98% 4%",
        border: "1.5px solid black"
    };

    // Data Pengalaman (Sudah dipisah antara Aslab dan Asprak Jarkom)
    const experiences = [
        {
            id: 1,
            role: "Vice Chairman (Wakahim)",
            organization: "HMDSI",
            period: "Present",
            desc: "Co-leading the student association, managing organizational programs, and serving as a bridge for student aspirations.",
            icon: "⚖️",
            details: "Sebagai Wakil Ketua Himpunan, saya bertanggung jawab atas koordinasi internal pengurus, memastikan program kerja berjalan sesuai timeline, dan menjaga sinergi antar divisi. Ini adalah pengalaman manajerial yang sangat berharga.",
            photos: [
                { src: "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=600", caption: "Rapat koordinasi awal tahun kepengurusan HMDSI." },
                { src: "https://images.pexels.com/photos/3182781/pexels-photo-3182781.jpeg?auto=compress&cs=tinysrgb&w=600", caption: "Sesi diskusi bersama mahasiswa D3SI untuk menampung aspirasi." }
            ]
        },
        {
            id: 2,
            role: "Chairman of Batch 2024",
            organization: "D3 Information Systems",
            period: "2024 - Present",
            desc: "Representing and leading the D3SI batch of 2024. Coordinating major batch events and fostering solidarity.",
            icon: "🚩",
            details: "Menjadi representasi angkatan 2024. Saya mengurus segala kebutuhan administratif angkatan, termasuk koordinasi pembuatan jaket angkatan (Synertia) dan menjadi jembatan komunikasi antara dosen dan mahasiswa.",
            photos: [
                { src: "https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=600", caption: "Briefing bersama panitia inti angkatan 2024." },
                { src: "https://images.pexels.com/photos/2675061/pexels-photo-2675061.jpeg?auto=compress&cs=tinysrgb&w=600", caption: "Distribusi jaket angkatan 'Synertia' kepada teman-teman." }
            ]
        },
        {
            id: 3,
            role: "IT Laboratory Assistant",
            organization: "Fakultas Ilmu Terapan (FIT)",
            period: "Present",
            desc: "Assisting daily laboratory operations, maintaining lab infrastructure, and supporting technical activities within the faculty.",
            icon: "🖥️",
            details: "Menjaga dan merawat infrastruktur laboratorium IT di Fakultas Ilmu Terapan. Memastikan semua perangkat lunak dan keras siap digunakan untuk menunjang kegiatan belajar mengajar mahasiswa.",
            photos: [
                { src: "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=600", caption: "Maintenance rutin PC di Laboratorium FIT." }
            ]
        },
        {
            id: 4,
            role: "Practicum Assistant (Asprak) Jarkom",
            organization: "Computer Networks Course",
            period: "Present",
            desc: "Guiding students through hands-on networking labs, Cisco Packet Tracer setups, and technical problem-solving.",
            icon: "🌐",
            details: "Mendampingi praktikan dalam memahami konsep Jaringan Komputer. Mulai dari pengenalan topologi, subnetting, hingga konfigurasi router menggunakan Cisco Packet Tracer secara langsung.",
            photos: [
                { src: "https://images.pexels.com/photos/2881232/pexels-photo-2881232.jpeg?auto=compress&cs=tinysrgb&w=600", caption: "Mengawasi jalannya praktikum Jaringan Komputer di kelas." },
                { src: "https://images.pexels.com/photos/5475756/pexels-photo-5475756.jpeg?auto=compress&cs=tinysrgb&w=600", caption: "Sesi tanya jawab dan troubleshooting error jaringan mahasiswa." }
            ]
        },
        {
            id: 5,
            role: "Research Intern",
            organization: "Research Institute for Convergence & Smart Living",
            period: "Internship",
            desc: "Participating in research initiatives focused on smart living technologies and convergence systems.",
            icon: "🔬",
            details: "Terlibat dalam proyek riset pengembangan ekosistem smart living. Saya banyak belajar tentang integrasi perangkat digital dengan kehidupan sehari-hari serta metodologi penelitian terapan.",
            photos: [
                { src: "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=600", caption: "Presentasi progres riset mingguan bersama tim peneliti." },
                { src: "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=600", caption: "Pengujian prototipe sistem smart living di laboratorium." }
            ]
        }
    ];

    const toggleExpand = (id: number) => {
        setExpandedId(expandedId === id ? null : id);
    };

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, x: -20 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } }
    };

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
                <Link href="/experience" className="relative group text-black transition-colors duration-300">
                    Experience
                    <span className="absolute -bottom-1 left-0 w-full h-[1px] bg-black"></span>
                </Link>
                <Link href="/hmdsi" className="relative group hover:text-black transition-colors duration-300">
                    HMDSI
                    <span className="absolute -bottom-1 left-1/2 w-0 h-[1px] bg-black transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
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

            {/* MAIN CONTENT - EXPANDABLE TIMELINE */}
            <main className="flex-1 flex flex-col pt-12 md:pt-20 pb-24 px-6 md:px-12 w-full max-w-4xl mx-auto">

                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-16 text-center md:text-left border-b border-gray-300 pb-6"
                >
                    <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 uppercase">
                        The Journey
                    </h1>
                    <p className="text-gray-500 tracking-widest text-xs md:text-sm uppercase font-medium">
                        Leadership, Technical Practices, and Research.
                    </p>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="flex flex-col gap-8 w-full relative"
                >
                    {/* Garis Vertikal */}
                    <div className="hidden md:block absolute left-[32px] top-8 bottom-8 w-[2px] bg-gray-200 -z-10"></div>

                    {experiences.map((exp) => (
                        <motion.div
                            key={exp.id}
                            variants={itemVariants}
                            className="flex flex-col md:flex-row items-start gap-4 md:gap-8 group"
                        >
                            {/* Icon Circle */}
                            <div className="hidden md:flex items-center justify-center w-16 h-16 bg-white border-2 border-black rounded-full flex-shrink-0 z-10 shadow-sm" style={{ borderRadius: "40% 60% 70% 30% / 40% 50% 60% 50%" }}>
                                <span className="text-2xl">{exp.icon}</span>
                            </div>

                            {/* CARD UTAMA (Bisa diklik) */}
                            <div
                                onClick={() => toggleExpand(exp.id)}
                                className="flex-1 bg-white p-6 md:p-8 hover:bg-gray-50 transition-colors duration-300 w-full cursor-pointer overflow-hidden"
                                style={doodleBorderStyle}
                            >
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                                    <div>
                                        <h2 className="text-lg md:text-xl font-bold tracking-wide uppercase">
                                            {exp.role}
                                        </h2>
                                        <h3 className="text-sm md:text-base font-semibold text-gray-700 mt-1">
                                            {exp.organization}
                                        </h3>
                                    </div>

                                    <div className="flex items-center gap-4 self-start md:self-center">
                                        <div className="inline-block px-3 py-1 bg-black text-white text-[9px] tracking-[0.2em] uppercase font-bold" style={{ borderRadius: '255px 15px 225px 15px/15px 225px 15px 255px' }}>
                                            {exp.period}
                                        </div>
                                        {/* Icon Panah (Indikator Expand) */}
                                        <motion.div
                                            animate={{ rotate: expandedId === exp.id ? 180 : 0 }}
                                            className="w-6 h-6 flex items-center justify-center text-gray-400 border border-gray-300 rounded-full"
                                        >
                                            ↓
                                        </motion.div>
                                    </div>
                                </div>

                                <p className="text-xs md:text-sm font-light text-gray-600 leading-relaxed">
                                    {exp.desc}
                                </p>

                                {/* BAGIAN DETAIL YANG MUNCUL SAAT DIKLIK */}
                                <AnimatePresence>
                                    {expandedId === exp.id && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.4, ease: "easeInOut" }}
                                            className="overflow-hidden"
                                        >
                                            <div className="mt-6 pt-6 border-t border-dashed border-gray-300">
                                                <p className="text-sm text-gray-800 leading-relaxed mb-6">
                                                    {exp.details}
                                                </p>

                                                {/* Grid Foto-Foto Kegiatan */}
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                    {exp.photos.map((photo, i) => (
                                                        <div key={i} className="flex flex-col">
                                                            {/* Pakai tag <img> biasa sementara biar gak error. Nanti ganti dengan file lokal kamu */}
                                                            <div className="w-full h-48 md:h-56 relative border border-black bg-gray-100 overflow-hidden mb-3" style={doodleBorderStyle}>
                                                                <img
                                                                    src={photo.src}
                                                                    alt={`Kegiatan ${exp.role}`}
                                                                    className="w-full h-full object-cover p-1.5"
                                                                />
                                                            </div>
                                                            <p className="text-[10px] tracking-wide text-gray-500 uppercase font-medium px-2 border-l-2 border-black">
                                                                {photo.caption}
                                                            </p>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                            </div>
                        </motion.div>
                    ))}
                </motion.div>

            </main>
        </div>
    );
}