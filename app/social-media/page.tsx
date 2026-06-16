"use client";

import Link from 'next/link';
import { motion, Variants } from 'framer-motion';

export default function SocialMediaPage() {
    const doodleBorderStyle = {
        borderRadius: "2% 98% 3% 97% / 96% 2% 98% 4%",
        border: "1.5px solid black"
    };

    const socials = [
        {
            id: 1,
            name: "LinkedIn",
            handle: "Mochamad Yoga Nofan N",
            desc: "Professional network, work experiences, and academic achievements.",
            link: "https://linkedin.com/in/mochamadyoganofan",
            color: "hover:bg-[#0077B5] hover:text-white hover:border-[#0077B5]",
            icon: (
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
            )
        },
        {
            id: 2,
            name: "GitHub",
            handle: "@yoganofan",
            desc: "Open-source projects, repositories, and my coding journey.",
            link: "https://github.com",
            color: "hover:bg-[#24292e] hover:text-white hover:border-[#24292e]",
            icon: (
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
            )
        },
        {
            id: 3,
            name: "Instagram",
            handle: "@yoganofan",
            desc: "Behind the scenes, organization updates, and personal visual diary.",
            link: "https://instagram.com/yoganvn",
            color: "hover:bg-gradient-to-tr hover:from-[#fd5949] hover:to-[#d6249f] hover:text-white hover:border-transparent",
            icon: (
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
            )
        },
        {
            id: 4,
            name: "Email",
            handle: "yoganovann@gmail.com",
            desc: "For inquiries, collaborations, or just a friendly chat.",
            link: "mailto:hi.yoganofan@gmail.com",
            color: "hover:bg-black hover:text-white hover:border-black",
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
            )
        }
    ];

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
    };

    return (
        <div className="min-h-screen flex flex-col bg-white text-black font-sans relative overflow-x-hidden">

            <header className="border-b border-black flex justify-center items-center px-6 py-4">
                <div className="font-semibold tracking-[0.2em] text-[11px] uppercase text-center text-black">
                    Mochamad Yoga Nofan N
                </div>
            </header>

            <nav className="border-b border-black flex md:flex-wrap md:justify-center overflow-x-auto whitespace-nowrap gap-x-8 md:gap-x-12 px-6 py-3 text-[10px] tracking-[0.15em] uppercase text-gray-800 font-medium [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                <Link href="/" className="relative group hover:text-black transition-colors duration-300">
                    All
                    <span className="absolute -bottom-1 left-1/2 w-0 h-[1px] bg-black transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                </Link>
                <Link href="/social-media" className="relative group text-black transition-colors duration-300">
                    Social Media
                    <span className="absolute -bottom-1 left-0 w-full h-[1px] bg-black"></span>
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

            <main className="flex-1 flex flex-col pt-12 md:pt-20 pb-24 px-6 md:px-12 w-full max-w-5xl mx-auto">

                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-16 text-center md:text-left border-b border-gray-300 pb-6"
                >
                    {/* PERBAIKAN TANDA KUTIP DI SINI */}
                    <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 uppercase">
                        Let&apos;s Connect
                    </h1>
                    <p className="text-gray-500 tracking-widest text-xs md:text-sm uppercase font-medium">
                        Find me across the digital ecosystem.
                    </p>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full"
                >
                    {socials.map((social) => (
                        <motion.a
                            key={social.id}
                            href={social.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            variants={itemVariants}
                            whileHover={{ scale: 1.02, rotate: social.id % 2 === 0 ? 1 : -1 }}
                            whileTap={{ scale: 0.98 }}
                            className={`group flex flex-col justify-between p-8 bg-white cursor-pointer transition-colors duration-500 ease-out ${social.color}`}
                            style={doodleBorderStyle}
                        >
                            <div className="flex justify-between items-start mb-12">
                                <div className="p-4 border-2 border-black rounded-full group-hover:border-transparent transition-colors">
                                    {social.icon}
                                </div>
                                <div className="text-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    ↗
                                </div>
                            </div>

                            <div>
                                <h2 className="text-[10px] tracking-[0.2em] uppercase font-bold mb-2">
                                    {social.name}
                                </h2>
                                <h3 className="text-xl md:text-2xl font-bold mb-3 tracking-wide">
                                    {social.handle}
                                </h3>
                                <p className="text-xs md:text-sm font-light opacity-70 group-hover:opacity-90 leading-relaxed">
                                    {social.desc}
                                </p>
                            </div>
                        </motion.a>
                    ))}
                </motion.div>

            </main>
        </div>
    );
}