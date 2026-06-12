"use client";

import Link from 'next/link';
import { useState } from 'react';
import { motion, Variants, AnimatePresence } from 'framer-motion';

export default function SynertiaPage() {
    // State untuk mengontrol kotak mana yang sedang terbuka
    const [expandedId, setExpandedId] = useState<number | null>(null);

    const doodleBorderStyle = {
        borderRadius: "2% 98% 3% 97% / 96% 2% 98% 4%",
        border: "1.5px solid black"
    };

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
    };

    const toggleExpand = (id: number) => {
        setExpandedId(expandedId === id ? null : id);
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
                <Link href="/experience" className="relative group hover:text-black transition-colors duration-300">
                    Experience
                    <span className="absolute -bottom-1 left-1/2 w-0 h-[1px] bg-black transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                </Link>
                <Link href="/hmdsi" className="relative group hover:text-black transition-colors duration-300">
                    HMDSI
                    <span className="absolute -bottom-1 left-1/2 w-0 h-[1px] bg-black transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                </Link>

                {/* Active Line pada menu SYNERTIA */}
                <Link href="/synertia" className="relative group text-black transition-colors duration-300">
                    Synertia
                    <span className="absolute -bottom-1 left-0 w-full h-[1px] bg-black"></span>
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
            <main className="flex-1 flex flex-col pt-16 md:pt-24 pb-32 px-6 md:px-12 w-full max-w-6xl mx-auto relative">

                {/* HERO & PHILOSOPHY SECTION */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="flex flex-col items-center text-center mb-24"
                >
                    <h3 className="text-gray-500 tracking-[0.3em] text-[10px] md:text-xs uppercase font-bold mb-4">
                        D3 Information Systems • Batch 48 / 2024
                    </h3>
                    {/* Tulisan Merah Menyala */}
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter uppercase mb-8 text-[#ff0000]">
                        Synertia
                    </h1>

                    <div className="max-w-3xl flex flex-col items-center">
                        <h2 className="text-lg md:text-2xl font-bold tracking-widest uppercase mb-6 pb-4 border-b-2 border-black inline-block">
                            Synergy Eternity Association
                        </h2>
                        <p className="text-sm md:text-base text-gray-700 leading-relaxed font-light text-justify md:text-center px-4">
                            Lebih dari sekadar nama angkatan. <strong>Synergy</strong> melambangkan kekuatan kolektif kami—menyatukan berbagai isi kepala, latar belakang, dan ego menjadi satu gerakan yang selaras. <strong>Eternity</strong> adalah janji bahwa solidaritas, cerita, dan ikatan yang terbentuk di lorong-lorong kampus ini tidak akan berhenti saat wisuda, melainkan abadi.
                        </p>
                    </div>
                </motion.div>

                {/* BENTO GRID: INITIATIVES & RESPONSIBILITIES */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full"
                >

                    {/* CARD 1: MAKRAB */}
                    <motion.div
                        variants={itemVariants}
                        onClick={() => toggleExpand(1)}
                        className="col-span-1 md:col-span-2 bg-white p-8 group hover:bg-gray-50 transition-colors duration-300 flex flex-col cursor-pointer overflow-hidden"
                        style={doodleBorderStyle}
                    >
                        <div className="flex justify-between items-start mb-12">
                            <div className="w-12 h-12 border-2 border-black rounded-full flex items-center justify-center text-xl group-hover:rotate-12 transition-transform">
                                🔥
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="text-[10px] tracking-widest uppercase font-bold bg-black text-white px-3 py-1" style={{ borderRadius: '255px 15px 225px 15px/15px 225px 15px 255px' }}>Executed</span>
                                <span className="text-gray-400 text-sm">{expandedId === 1 ? '▲' : '▼'}</span>
                            </div>
                        </div>
                        <div>
                            <h3 className="text-gray-400 text-[10px] font-bold tracking-[0.2em] uppercase mb-1">Core Program</h3>
                            <h2 className="text-2xl font-black uppercase mb-3 tracking-wide">Malam Keakraban (Makrab)</h2>
                            <p className="text-sm text-gray-600 leading-relaxed font-light">
                                Titik awal meleburnya batas antar mahasiswa. Proker ini dirancang bukan sekadar ajang kumpul, tapi sebagai katalis untuk membangun <em>chemistry</em>, meruntuhkan kecanggungan, dan menanamkan nilai-nilai <em>Synergy</em> secara nyata di lapangan.
                            </p>
                        </div>

                        {/* Expandable Image Area */}
                        <AnimatePresence>
                            {expandedId === 1 && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.4 }}
                                    className="overflow-hidden"
                                >
                                    <div className="mt-6 pt-6 border-t border-dashed border-gray-300 grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="w-full aspect-video bg-gray-100 border border-black overflow-hidden" style={doodleBorderStyle}>
                                            <img src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Makrab 1" className="w-full h-full object-cover p-1" />
                                        </div>
                                        <div className="w-full aspect-video bg-gray-100 border border-black overflow-hidden" style={doodleBorderStyle}>
                                            <img src="https://images.pexels.com/photos/3182781/pexels-photo-3182781.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Makrab 2" className="w-full h-full object-cover p-1" />
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>

                    {/* CARD 2: JAKET ANGKATAN */}
                    <motion.div
                        variants={itemVariants}
                        onClick={() => toggleExpand(2)}
                        className="col-span-1 bg-[#0a0a0a] text-white p-8 group hover:bg-black transition-colors duration-300 flex flex-col cursor-pointer overflow-hidden"
                        style={doodleBorderStyle}
                    >
                        <div className="flex justify-between items-start mb-12">
                            <div className="w-12 h-12 border-2 border-gray-600 rounded-full flex items-center justify-center text-xl group-hover:-rotate-12 transition-transform">
                                🧥
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="text-[10px] tracking-widest uppercase font-bold border border-gray-600 px-3 py-1" style={{ borderRadius: '255px 15px 225px 15px/15px 225px 15px 255px' }}>Executed</span>
                                <span className="text-gray-500 text-sm">{expandedId === 2 ? '▲' : '▼'}</span>
                            </div>
                        </div>
                        <div>
                            <h3 className="text-gray-400 text-[10px] font-bold tracking-[0.2em] uppercase mb-1">Core Program</h3>
                            <h2 className="text-2xl font-black uppercase mb-3 tracking-wide">Jaket Angkatan</h2>
                            <p className="text-sm text-gray-400 leading-relaxed font-light">
                                Simbol fisik kebanggaan Synertia. Mengawal proses dari sayembara desain, negosiasi vendor, pendataan, hingga distribusi ke seluruh mahasiswa D3SI 2024.
                            </p>
                        </div>

                        {/* Expandable Image Area (Dark Theme Border) */}
                        <AnimatePresence>
                            {expandedId === 2 && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.4 }}
                                    className="overflow-hidden"
                                >
                                    <div className="mt-6 pt-6 border-t border-dashed border-gray-700 flex flex-col gap-4">
                                        <div className="w-full aspect-video bg-[#1a1a1a] border border-gray-600 overflow-hidden" style={doodleBorderStyle}>
                                            <img src="https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Jaket 1" className="w-full h-full object-cover p-1" />
                                        </div>
                                        <div className="w-full aspect-video bg-[#1a1a1a] border border-gray-600 overflow-hidden" style={doodleBorderStyle}>
                                            <img src="https://images.pexels.com/photos/2675061/pexels-photo-2675061.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Jaket 2" className="w-full h-full object-cover p-1" />
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>

                    {/* CARD 3: FORUM KETANG FIT */}
                    <motion.div
                        variants={itemVariants}
                        onClick={() => toggleExpand(3)}
                        className="col-span-1 bg-white p-8 group hover:bg-gray-50 transition-colors duration-300 cursor-pointer overflow-hidden flex flex-col justify-between"
                        style={doodleBorderStyle}
                    >
                        <div>
                            <div className="flex justify-between items-start mb-8">
                                <div className="w-10 h-10 border border-dashed border-black flex items-center justify-center text-lg group-hover:scale-110 transition-transform">
                                    🤝
                                </div>
                                <span className="text-gray-400 text-sm">{expandedId === 3 ? '▲' : '▼'}</span>
                            </div>
                            <h3 className="text-gray-400 text-[10px] font-bold tracking-[0.2em] uppercase mb-1">Leadership Duty</h3>
                            <h2 className="text-lg font-bold uppercase mb-3">Forum Ketang FIT</h2>
                            <p className="text-xs text-gray-600 leading-relaxed font-light">
                                Mewakili D3SI dalam rapat koordinasi bersama seluruh Ketua Angkatan se-Fakultas Ilmu Terapan (FIT). Membahas isu lintas jurusan, menyelaraskan pergerakan mahasiswa fakultas, dan membangun relasi strategis.
                            </p>
                        </div>

                        <AnimatePresence>
                            {expandedId === 3 && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.4 }}
                                    className="overflow-hidden"
                                >
                                    <div className="mt-6 pt-6 border-t border-dashed border-gray-300 flex flex-col gap-4">
                                        <div className="w-full aspect-video bg-gray-100 border border-black overflow-hidden" style={doodleBorderStyle}>
                                            <img src="https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Forum 1" className="w-full h-full object-cover p-1" />
                                        </div>
                                        <div className="w-full aspect-video bg-gray-100 border border-black overflow-hidden" style={doodleBorderStyle}>
                                            <img src="https://images.pexels.com/photos/2881232/pexels-photo-2881232.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Forum 2" className="w-full h-full object-cover p-1" />
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>

                    {/* CARD 4: PROBLEM SOLVING (Lebar 2 Kolom) */}
                    <motion.div
                        variants={itemVariants}
                        onClick={() => toggleExpand(4)}
                        className="col-span-1 md:col-span-2 bg-white p-8 group hover:bg-gray-50 transition-colors duration-300 cursor-pointer overflow-hidden flex flex-col"
                        style={doodleBorderStyle}
                    >
                        <div className="flex flex-col md:flex-row gap-6 md:items-start justify-between">
                            <div className="flex-1">
                                <h3 className="text-gray-400 text-[10px] font-bold tracking-[0.2em] uppercase mb-1">Internal Affairs</h3>
                                <h2 className="text-xl font-bold uppercase mb-3">Batch Crisis Management</h2>
                                <p className="text-sm text-gray-600 leading-relaxed font-light">
                                    Menjadi garda terdepan saat terjadi gesekan internal atau masalah akademik yang menimpa teman-teman seangkatan. Berperan sebagai mediator, pendengar yang objektif, dan mencari jalan tengah terbaik demi menjaga keutuhan <em>Synertia</em>.
                                </p>
                            </div>
                            <div className="flex flex-row md:flex-col items-center gap-4 justify-between">
                                <div className="hidden md:flex w-20 h-20 border-2 border-black rounded-full items-center justify-center text-3xl shrink-0 group-hover:rotate-[360deg] transition-transform duration-1000">
                                    🧩
                                </div>
                                <span className="text-gray-400 text-sm ml-auto md:ml-0">{expandedId === 4 ? '▲' : '▼'}</span>
                            </div>
                        </div>

                        <AnimatePresence>
                            {expandedId === 4 && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.4 }}
                                    className="overflow-hidden"
                                >
                                    <div className="mt-6 pt-6 border-t border-dashed border-gray-300 grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="w-full aspect-video bg-gray-100 border border-black overflow-hidden" style={doodleBorderStyle}>
                                            <img src="https://images.pexels.com/photos/5475756/pexels-photo-5475756.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Crisis 1" className="w-full h-full object-cover p-1" />
                                        </div>
                                        <div className="w-full aspect-video bg-gray-100 border border-black overflow-hidden" style={doodleBorderStyle}>
                                            <img src="https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Crisis 2" className="w-full h-full object-cover p-1" />
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>

                </motion.div>

            </main>
        </div>
    );
}