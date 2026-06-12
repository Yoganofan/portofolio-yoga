"use client";

import Link from 'next/link';
import Image from 'next/image'; 
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Home() {
  const titles = ["STUDENT", "DEVELOPER", "ASSISTANT", "FOUNDER"];
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const [catDiscovered, setCatDiscovered] = useState(false);
  const [isImageOpen, setIsImageOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTitleIndex((prevIndex) => (prevIndex + 1) % titles.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [titles.length]);

  const textVariants = {
    initial: { opacity: 0, y: -10 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 10 },
  };

  const doodleBorderStyle = {
    borderRadius: "2% 98% 3% 97% / 96% 2% 98% 4%",
    border: "1.5px solid black"
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-black font-sans relative overflow-x-hidden">
      
      {/* HEADER & NAVBAR */}
      <header className="border-b border-black flex justify-center items-center px-6 py-4">
        <div className="font-semibold tracking-[0.2em] text-[11px] uppercase text-center text-black">
          Mochamad Yoga Nofan N
        </div>
      </header>

      {/* NAVBAR dengan tambahan Experience dan scrollable di Mobile */}
      <nav className="border-b border-black flex md:flex-wrap md:justify-center overflow-x-auto whitespace-nowrap gap-x-8 md:gap-x-12 px-6 py-3 text-[10px] tracking-[0.15em] uppercase text-gray-800 font-medium [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        
        {/* ALL (Home) - Garis bawah aktif permanen karena sedang di Home */}
        <Link href="/" className="relative group text-black transition-colors duration-300">
          All
          <span className="absolute -bottom-1 left-0 w-full h-[1px] bg-black"></span>
        </Link>
        
        <Link href="/social-media" className="relative group hover:text-black transition-colors duration-300">
          Social Media
          <span className="absolute -bottom-1 left-1/2 w-0 h-[1px] bg-black transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
        </Link>
        
        <Link href="/course" className="relative group hover:text-black transition-colors duration-300">
          Course
          <span className="absolute -bottom-1 left-1/2 w-0 h-[1px] bg-black transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
        </Link>

        {/* Tambahan Menu Experience */}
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

      {/* MAIN CONTAINER */}
      <main className="flex-1 flex flex-col pt-8 md:pt-12 pb-24 w-full">
        
        {/* HERO SECTION */}
        <div className="flex flex-col items-center w-full px-6 mb-24">
          <div className="flex flex-col items-center text-black mb-6 md:mb-8">
            <div className="flex items-center text-[10px] md:text-[12px] tracking-[0.1em] md:tracking-[0.15em] uppercase font-medium mb-1.5">
              <span>YOU'RE NOT JUST A [</span>
              <div className="w-[100px] md:w-[120px] h-[1.2em] text-center relative overflow-hidden inline-block mx-1">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={currentTitleIndex}
                    variants={textVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="absolute inset-0 flex items-center justify-center font-bold text-black"
                  >
                    {titles[currentTitleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
              <span>].</span>
            </div>
            <h2 className="text-[10px] md:text-[12px] tracking-[0.1em] md:tracking-[0.15em] uppercase font-medium text-black">
              THOSE ARE LABELS. YOU ARE THE CREATOR.
            </h2>
          </div>

          <div className="relative flex justify-center items-center w-full max-w-[380px]">
            <video src="/ayunan.mp4" autoPlay loop muted playsInline className="w-full h-auto object-contain mix-blend-multiply" />
          </div>
        </div>

        {/* CONTAINER BAWAH */}
        <div className="w-full max-w-5xl mx-auto px-6 md:px-12 flex flex-col">

          {/* 01. PERSONAL NOTE */}
          <section className="flex flex-col items-start mb-32 w-full">
            <h3 className="text-[10px] tracking-[0.2em] uppercase font-bold mb-6 border-b border-gray-300 pb-2 w-full text-left">
              01. Personal Note
            </h3>
            
            <div className="w-full flex flex-col md:flex-row gap-12 items-center md:items-start">
              
              <div className="w-full md:w-[400px] border border-gray-200 rounded-[20px] bg-white shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col flex-shrink-0">
                <div className="p-6 md:p-8 flex flex-col items-start bg-white">
                  <div className="inline-block bg-gray-100 text-black text-[11px] px-4 py-1.5 rounded-full mb-6 font-medium">
                    From: yoga ganteng
                  </div>
                  
                  <p className="text-3xl text-black leading-relaxed tracking-wide" style={{ fontFamily: 'var(--font-doodle)' }}>
                    you taught me what home feels like, now i'm just lost...
                  </p> 
                </div>

                <div className="w-full bg-[#fcfcfc] border-t border-gray-100 p-2">
                  <iframe 
                    style={{ borderRadius: '12px' }} 
                    src="https://open.spotify.com/embed/track/39M8SHyEuWiJSXODMY3YJ3?si=722584653015472d" 
                    width="100%" 
                    height="152" 
                    frameBorder="0" 
                    allowFullScreen={false} 
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
                    loading="lazy"
                  ></iframe>
                </div>
              </div>

              <div className="flex-1 flex flex-col justify-center text-left pt-4 md:pt-12">
                <p className="text-sm md:text-base text-gray-600 leading-relaxed font-light">
                  "Sometimes I wonder why I keep pushing myself with all these codes, practicums, and organization meetings... 
                  <br/><br/>
                  but building things from scratch and leading my batch gives me a sense of purpose that I can't find anywhere else."
                </p>
              </div>

            </div>
          </section>

          {/* 02. SHOWCASE CARDS */}
          <section className="flex flex-col items-start mb-32 w-full">
            <h3 className="text-[10px] tracking-[0.2em] uppercase font-bold mb-6 border-b border-gray-300 pb-2 w-full text-left">
              02. Recent Works
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
              <Link href="/programming" className="flex flex-col items-start text-left p-6 bg-white hover:bg-gray-50 transition-colors group cursor-pointer" style={doodleBorderStyle}>
                <div className="w-12 h-12 border border-dashed border-gray-400 rounded-full flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform">
                  <span className="text-lg opacity-60">{"</>"}</span>
                </div>
                <h4 className="text-[11px] tracking-[0.15em] uppercase font-bold mb-3">Web & Mobile</h4>
                <p className="text-[10px] text-gray-600 font-light leading-relaxed">Full-stack solutions and cross-platform mobile apps architecture using Laravel and Flutter.</p>
              </Link>
              
              <Link href="/3d" className="flex flex-col items-start text-left p-6 bg-white hover:bg-gray-50 transition-colors group cursor-pointer" style={doodleBorderStyle}>
                <div className="w-12 h-12 border border-dashed border-gray-400 flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform">
                  <span className="text-lg opacity-60">{"🎮"}</span>
                </div>
                <h4 className="text-[11px] tracking-[0.15em] uppercase font-bold mb-3">3D Environments</h4>
                <p className="text-[10px] text-gray-600 font-light leading-relaxed">Game development and lighting scripts utilizing the Unity engine.</p>
              </Link>
              
              <Link href="/synertia" className="flex flex-col items-start text-left p-6 bg-white hover:bg-gray-50 transition-colors group cursor-pointer" style={doodleBorderStyle}>
                <div className="w-12 h-12 border border-dashed border-gray-400 rounded-lg flex items-center justify-center mb-6 group-hover:-rotate-12 transition-transform">
                  <span className="text-lg opacity-60">{"🌱"}</span>
                </div>
                <h4 className="text-[11px] tracking-[0.15em] uppercase font-bold mb-3">Synertia</h4>
                <p className="text-[10px] text-gray-600 font-light leading-relaxed">Managing an eco-conscious digital innovation project and brand strategy.</p>
              </Link>
            </div>
          </section>

          {/* 03. BEHIND THE LABELS */}
          <section className="flex flex-col-reverse md:flex-row items-center md:items-start justify-between gap-12 w-full mb-12">
            
            <div className="flex-1 flex flex-col items-start text-left max-w-lg">
              <h3 className="text-[10px] tracking-[0.2em] uppercase font-bold mb-6 border-b border-gray-300 pb-2 w-full">
                03. Behind The Labels
              </h3>
              <p className="text-[11px] tracking-widest leading-[2em] text-gray-700 font-light mb-4">
                I am Mochamad Yoga Nofan Normansyah, an Information Systems student at Telkom University based in West Java. 
              </p>
              <p className="text-[11px] tracking-widest leading-[2em] text-gray-700 font-light mb-8">
                Beyond the lines of code and technical architectures, I dedicate my time to organizational leadership. I blend technical logic with creative problem-solving.
              </p>
              
              <div className="flex flex-col gap-4 w-full pt-2">
                <div className="flex justify-between items-center text-[9px] tracking-widest uppercase border-b border-gray-100 pb-2">
                  <span className="font-bold">Base</span>
                  <span className="text-gray-500">Bandung / Sukabumi</span>
                </div>
                <div className="flex justify-between items-center text-[9px] tracking-widest uppercase border-b border-gray-100 pb-2">
                  <span className="font-bold">Focus</span>
                  <span className="text-gray-500">Full-Stack & Leadership</span>
                </div>
              </div>
            </div>

            <div 
              onClick={() => setIsImageOpen(true)}
              className="relative w-56 h-72 flex-shrink-0 bg-gray-100 grayscale hover:grayscale-0 transition-all duration-700 cursor-zoom-in overflow-hidden mt-8 md:mt-0" 
              style={{...doodleBorderStyle, transform: 'rotate(2deg)'}}
            >
              <Image 
                src="/fotoyoga.webp" 
                alt="Mochamad Yoga Nofan" 
                fill 
                className="object-cover p-1.5" 
                sizes="224px" 
                priority 
              />
            </div>

          </section>

        </div>
      </main>

      {/* EASTER EGG */}
      <div 
        className="fixed bottom-4 right-4 md:bottom-8 md:right-8 cursor-pointer opacity-50 hover:opacity-100 transition-opacity flex items-center gap-2 z-40"
        onClick={() => setCatDiscovered(!catDiscovered)}
      >
        <AnimatePresence>
          {catDiscovered && (
            <motion.div 
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="bg-white border border-black px-3 py-1 text-[10px] tracking-widest uppercase"
              style={{ borderRadius: '255px 15px 225px 15px/15px 225px 15px 255px' }}
            >
              Meow.
            </motion.div>
          )}
        </AnimatePresence>
        <span className="text-xl grayscale filter">🐈</span>
      </div>

      {/* MODAL FULL-SCREEN UNTUK PREVIEW FOTO */}
      <AnimatePresence>
        {isImageOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsImageOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-6 cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md aspect-[3/4] bg-white"
              style={doodleBorderStyle}
            >
              <Image 
                src="/fotoyoga.webp" 
                alt="Mochamad Yoga Nofan" 
                fill 
                className="object-cover p-2" 
                sizes="(max-width: 768px) 100vw, 400px" 
              />
              
              <button 
                onClick={() => setIsImageOpen(false)}
                className="absolute -top-4 -right-4 w-10 h-10 bg-white border-2 border-black rounded-full flex items-center justify-center text-lg font-bold hover:bg-gray-100 transition-colors z-50 cursor-pointer"
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}