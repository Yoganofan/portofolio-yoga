"use client";

import Link from 'next/link';
import { motion, Variants } from 'framer-motion';

export default function ProgrammingPage() {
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

    // Data Proyek Programming
    const projects = [
        {
            id: 1,
            title: "Game Development & Environment",
            category: "Game Dev",
            desc: "Pengembangan game interaktif dengan fokus pada desain environment 3D, pencahayaan (lighting scripts), dan mekanik gameplay. Masih terus dalam tahap progres untuk penyempurnaan mekanik.",
            tech: ["Unity 3D", "C#", "Blender"],
            img: "https://images.pexels.com/photos/163036/mario-luigi-yoshi-figures-163036.jpeg?auto=compress&cs=tinysrgb&w=800"
        },
        {
            id: 2,
            title: "Junkslab Mobile App",
            category: "Mobile App",
            desc: "Aplikasi mobile Junkslab yang dirancang untuk platform Android/iOS. Berfokus pada UI/UX yang intuitif dan integrasi API yang mulus untuk memberikan pengalaman pengguna terbaik.",
            tech: ["Flutter", "Dart", "Firebase"],
            img: "https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg?auto=compress&cs=tinysrgb&w=800"
        },
        {
            id: 3,
            title: "Selected Junks Web",
            category: "Web Development",
            desc: "Platform berbasis web untuk ekosistem 'Selected Junks'. Dibangun dengan arsitektur yang solid untuk menangani traffic, menampilkan katalog secara dinamis, dan sistem manajemen konten (CMS).",
            tech: ["Laravel", "Tailwind CSS", "MySQL"],
            img: "https://images.pexels.com/photos/508256/pexels-photo-508256.jpeg?auto=compress&cs=tinysrgb&w=800"
        },
        {
            id: 4,
            title: "Smartphone E-Commerce",
            category: "Web Application",
            desc: "Sistem informasi web jual-beli Handphone (HP) dari nol. Dilengkapi dengan fitur manajemen inventaris, keranjang belanja, hingga sistem checkout dan tracking pemesanan.",
            tech: ["React.js", "Node.js", "MongoDB"],
            img: "https://images.pexels.com/photos/341523/pexels-photo-341523.jpeg?auto=compress&cs=tinysrgb&w=800"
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
                <Link href="/hmdsi" className="relative group hover:text-black transition-colors duration-300">
                    HMDSI
                    <span className="absolute -bottom-1 left-1/2 w-0 h-[1px] bg-black transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                </Link>
                <Link href="/synertia" className="relative group hover:text-black transition-colors duration-300">
                    Synertia
                    <span className="absolute -bottom-1 left-1/2 w-0 h-[1px] bg-black transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                </Link>

                {/* Active Line pada menu PROGRAMMING */}
                <Link href="/programming" className="relative group text-black transition-colors duration-300">
                    Programming
                    <span className="absolute -bottom-1 left-0 w-full h-[1px] bg-black"></span>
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
            <main className="flex-1 flex flex-col pt-16 md:pt-24 pb-32 px-6 md:px-12 w-full max-w-7xl mx-auto relative">

                {/* HERO TITLE */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="flex flex-col items-center text-center mb-20 border-b border-gray-300 pb-10"
                >
                    <div className="w-16 h-16 border-2 border-black flex items-center justify-center text-2xl mb-6" style={doodleBorderStyle}>
                        {"</>"}
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-6">
                        Digital Crafts
                    </h1>
                    <p className="text-gray-500 tracking-[0.2em] text-[10px] md:text-xs uppercase font-bold max-w-2xl leading-relaxed">
                        Translating ideas into logic. A collection of works ranging from web platforms, mobile applications, to interactive game environments.
                    </p>
                </motion.div>

                {/* PROJECT GALLERY GRID */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full"
                >
                    {projects.map((project) => (
                        <motion.div
                            key={project.id}
                            variants={itemVariants}
                            className="flex flex-col group cursor-pointer"
                        >
                            {/* Image Container */}
                            <div 
                                className="w-full aspect-[4/3] bg-gray-100 mb-6 overflow-hidden relative" 
                                style={doodleBorderStyle}
                            >
                                <img 
                                    src={project.img} 
                                    alt={project.title} 
                                    className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105 p-1"
                                />
                                {/* Label Kategori di pojok gambar */}
                                <div className="absolute top-4 left-4 bg-white border-2 border-black text-black px-3 py-1 text-[9px] font-bold tracking-widest uppercase transition-transform group-hover:-translate-y-1" style={{ borderRadius: '255px 15px 225px 15px/15px 225px 15px 255px' }}>
                                    {project.category}
                                </div>
                            </div>

                            {/* Deskripsi Container */}
                            <div className="flex flex-col px-2">
                                <h2 className="text-2xl font-bold uppercase tracking-wide mb-3 group-hover:underline decoration-2 underline-offset-4">
                                    {project.title}
                                </h2>
                                <p className="text-sm text-gray-600 leading-relaxed font-light mb-5">
                                    {project.desc}
                                </p>
                                
                                {/* Tech Stack Tags */}
                                <div className="flex flex-wrap gap-2">
                                    {project.tech.map((t, idx) => (
                                        <span 
                                            key={idx} 
                                            className="text-[10px] uppercase tracking-widest border border-gray-300 text-gray-500 px-2 py-1"
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

            </main>
        </div>
    );
}