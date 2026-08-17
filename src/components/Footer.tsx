import React from 'react';
import { Code, Palette, ArrowUp, Github, Linkedin, Youtube, Instagram, Facebook, Heart } from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 text-slate-400 py-12 relative backdrop-blur-xl bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Top Footer Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="space-y-2 text-center md:text-left">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              className="inline-flex items-center gap-2 font-bold text-white text-lg"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-500 to-purple-500 p-0.5">
                <div className="w-full h-full bg-[#0a0b10] rounded-[6px] flex items-center justify-center text-xs font-bold text-indigo-400">
                  FS
                </div>
              </div>
              <span>Fadli Santoso</span>
            </a>
            <p className="text-xs text-slate-400 max-w-sm">
              Portofolio Resmi Full-Stack & Systems Developer. Fokus pada pengkodean aplikasi web/mobile yang andal, administrasi jaringan IT, serta optimasi AI engineering workflow.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-2">
            <a
              href={PROFILE_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-white/20 text-slate-300 hover:text-white transition-colors backdrop-blur-md"
              title="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PROFILE_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-white/20 text-slate-300 hover:text-white transition-colors backdrop-blur-md"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="https://www.youtube.com/@KangOjolCilacap"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-white/20 text-slate-300 hover:text-white transition-colors backdrop-blur-md"
              title="YouTube"
            >
              <Youtube className="w-4 h-4" />
            </a>
            <a
              href="https://www.instagram.com/fsilverberg_"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-white/20 text-slate-300 hover:text-white transition-colors backdrop-blur-md"
              title="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://www.facebook.com/fadliSantoso"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-white/20 text-slate-300 hover:text-white transition-colors backdrop-blur-md"
              title="Facebook"
            >
              <Facebook className="w-4 h-4" />
            </a>

            {/* Back to Top */}
            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-xl bg-indigo-600/30 text-indigo-300 border border-indigo-400/30 hover:bg-indigo-600 hover:text-white transition-all cursor-pointer ml-2 backdrop-blur-md"
              title="Kembali ke Atas"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Bottom Copyright Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <div className="flex items-center gap-1.5">
            <span>© {new Date().getFullYear()} Fadli Santoso. Hak Cipta Dilindungi.</span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <span className="flex items-center gap-1 text-indigo-400">
              <Code className="w-3 h-3" /> Built with React & Tailwind
            </span>
            <span>•</span>
            <span className="flex items-center gap-1 text-purple-400">
              <Palette className="w-3 h-3" /> Designed with Precision
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
};
