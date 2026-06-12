"use client";

import Link from 'next/link';
import { useState } from 'react';

// Data course
const courseData = [
  {
    chapter: "001 - Jaringan Komputer Dasar",
    videos: [
      { id: 1, title: "1 - Pengenalan Topologi", duration: "5:23" },
      { id: 2, title: "2 - Setup Cisco Packet Tracer", duration: "8:46" },
      { id: 3, title: "3 - Konfigurasi IP Address", duration: "12:04" },
    ]
  },
  {
    chapter: "002 - Data Science (SPSS)",
    videos: [
      { id: 4, title: "1 - Instalasi & Interface SPSS", duration: "4:59" },
      { id: 5, title: "2 - Input Data & Variabel", duration: "10:15" },
      { id: 6, title: "3 - Uji Validitas & Reliabilitas", duration: "15:30" },
    ]
  }
];

export default function CoursePage() {
  const [activeVideoId, setActiveVideoId] = useState(1);

  return (
    <div className="h-screen flex flex-col bg-white text-black font-sans overflow-hidden">
      
      {/* 1. HEADER (Sama seperti Home: Tombol Back kiri, Nama tengah) */}
      <header className="border-b border-black flex items-center px-6 py-4">
        <div className="flex-1 flex justify-start">
          <Link href="/" className="flex items-center gap-2 text-[10px] tracking-widest uppercase font-medium hover:text-gray-500 transition-colors">
            <span className="text-sm leading-none -mt-[2px]">←</span> Back
          </Link>
        </div>

        <div className="flex-shrink-0 font-semibold tracking-[0.2em] text-[11px] uppercase text-center text-black">
          Mochamad Yoga Nofan N
        </div>

        <div className="flex-1"></div>
      </header>

      {/* 2. MAIN CONTENT */}
      <main className="flex-1 flex overflow-hidden">
        
        {/* SIDEBAR (Diperkecil agar tidak kegedean) */}
        <aside className="w-[280px] flex-shrink-0 border-r border-black overflow-y-auto hidden md:block bg-white [&::-webkit-scrollbar]:hidden">
          {courseData.map((section, index) => (
            <div key={index} className="flex flex-col border-b border-black last:border-b-0">
              <div className="px-5 py-3.5 bg-white text-[10px] font-bold tracking-[0.1em] uppercase text-black border-b border-black">
                {section.chapter}
              </div>
              
              <div className="flex flex-col">
                {section.videos.map((video) => (
                  <button
                    key={video.id}
                    onClick={() => setActiveVideoId(video.id)}
                    className={`text-left px-6 py-3 text-[11px] tracking-wide transition-all duration-200 border-b border-gray-100 last:border-b-0
                      ${activeVideoId === video.id 
                        ? 'bg-black text-white' 
                        : 'bg-white text-black hover:bg-black hover:text-white' 
                      }`}
                  >
                    {video.title}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </aside>

        {/* PLAYER AREA */}
        <section className="flex-1 bg-[#0a0a0a] flex items-center justify-center p-6">
          <div className="w-full aspect-video max-w-3xl bg-black border border-gray-800 rounded-lg flex items-center justify-center">
             <span className="text-gray-600 text-[10px] uppercase tracking-widest">Video Player</span>
          </div>
        </section>

      </main>
    </div>
  );
}