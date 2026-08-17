import React, { useState, useEffect } from 'react';
import { Code, Palette, Sparkles, ArrowRight, Download, CheckCircle2, Layers, Cpu, Compass } from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';

interface HeroProps {
  onExploreClick: () => void;
  onContactClick: () => void;
}

const ROTATING_TITLES = [
  'Full-Stack & Systems Developer',
  'Flutter & Dart Engineer',
  'Python FastAPI Developer',
  'IT Networking Specialist',
  'AI-Assisted Workflow Engineer'
];

export const Hero: React.FC<HeroProps> = ({ onExploreClick, onContactClick }) => {
  const [titleIndex, setTitleIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setTitleIndex((prev) => (prev + 1) % ROTATING_TITLES.length);
        setFade(true);
      }, 300);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  const handleDownloadCV = () => {
    const link = document.createElement('a');
    link.href = `${import.meta.env.BASE_URL}cv_fadli_santoso.pdf`;
    link.download = 'CV_Fadli_Santoso.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="top" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background ambient lighting effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-indigo-600/15 via-purple-600/15 to-pink-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Text & Intro */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/10 backdrop-blur-md shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-semibold text-slate-200">
                Tersedia untuk Proyek Web & Desain Grafis
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1]">
                Halo, Saya <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-indigo-300 to-purple-300">{PROFILE_INFO.name}</span>
              </h1>

              {/* Dynamic Title */}
              <div className="h-10 sm:h-12 flex items-center justify-center lg:justify-start">
                <span
                  className={`text-xl sm:text-2xl font-bold text-indigo-400 transition-opacity duration-300 flex items-center gap-2 ${
                    fade ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'
                  }`}
                >
                  <Sparkles className="w-5 h-5 text-indigo-400" />
                  {ROTATING_TITLES[titleIndex]}
                </span>
              </div>
            </div>

            {/* Tagline / Bio */}
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              {PROFILE_INFO.tagline}
            </p>

            {/* Dual Core Competencies Badges */}
            <div className="grid grid-cols-2 gap-3 max-w-md mx-auto lg:mx-0 pt-1">
              <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-md flex items-start gap-3">
                <div className="p-2 rounded-xl bg-indigo-500/20 text-indigo-400 shrink-0">
                  <Code className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xs font-bold text-slate-100">Aplikasi & Jaringan</h2>
                  <p className="text-[11px] text-slate-400">Flutter, FastAPI, Node.js, Python, SQL</p>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-md flex items-start gap-3">
                <div className="p-2 rounded-xl bg-purple-500/20 text-purple-400 shrink-0">
                  <Palette className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xs font-bold text-slate-100">Operasional & Kreatif</h2>
                  <p className="text-[11px] text-slate-400">IT Support, Video Editing, AI Workflow</p>
                </div>
              </div>
            </div>

            {/* CTA Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <button
                onClick={onExploreClick}
                className="px-6 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-xl shadow-indigo-600/30 border border-indigo-400/30 flex items-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer backdrop-blur-md"
              >
                <span>Jelajahi Portofolio</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onContactClick}
                className="px-6 py-3.5 rounded-2xl bg-white/[0.05] hover:bg-white/[0.1] text-slate-200 border border-white/10 font-semibold text-sm flex items-center gap-2 transition-all cursor-pointer backdrop-blur-md"
              >
                <span>Diskusi Proyek</span>
              </button>

              <button
                onClick={handleDownloadCV}
                className="p-3.5 rounded-2xl bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 hover:text-white border border-white/10 transition-all cursor-pointer backdrop-blur-md"
                title="Unduh CV PDF"
              >
                <Download className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Guarantees */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs text-slate-400 pt-2">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Kode Bersih & Terstruktur
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Vektor & Cetak High-Res
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Garansi Revisi Klien
              </span>
            </div>

          </div>

          {/* Right Column: Visual Avatar & Stats Card */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            
            <div className="relative w-full max-w-sm sm:max-w-md">
              {/* Glow border ring */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-30 blur-xl"></div>

              {/* Main Card */}
              <div className="relative rounded-[28px] glass-panel p-6 shadow-2xl">
                
                {/* Profile Image Banner */}
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-black/40 border border-white/10 group mb-6">
                  <img
                    src={`${import.meta.env.BASE_URL}avatar_fadli.jpg`}
                    alt={PROFILE_INFO.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 filter brightness-95"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0b10] via-transparent to-transparent"></div>
                  
                  {/* Overlay Badges */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-xl bg-black/60 border border-white/10 backdrop-blur-md text-[11px] font-semibold text-indigo-300 flex items-center gap-1.5">
                      <Cpu className="w-3.5 h-3.5 text-indigo-400" />
                      Frontend & Backend
                    </span>
                    <span className="px-3 py-1 rounded-xl bg-black/60 border border-white/10 backdrop-blur-md text-[11px] font-semibold text-purple-300 flex items-center gap-1.5">
                      <Compass className="w-3.5 h-3.5 text-purple-400" />
                      Visual Identity
                    </span>
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-3">
                  {PROFILE_INFO.stats.map((stat, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-2xl glass-card"
                    >
                      <div className="text-xl font-bold text-white tracking-tight">
                        {stat.value}
                      </div>
                      <div className="text-[11px] text-slate-400 font-medium leading-tight">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Floating Skill Pill */}
                <div className="mt-4 p-3 rounded-xl bg-white/[0.04] border border-white/10 backdrop-blur-md flex items-center justify-between text-xs text-indigo-200">
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-purple-400" />
                    <span className="font-medium">Kombinasi Spesialisasi</span>
                  </div>
                  <span className="font-bold text-indigo-300">Code + Design</span>
                </div>

              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
