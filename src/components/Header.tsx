import React, { useState, useEffect } from 'react';
import { Code, Palette, Menu, X, ArrowUpRight, Sparkles, FolderPlus } from 'lucide-react';
import { ProjectCategory } from '../types';

interface HeaderProps {
  activeCategory: ProjectCategory;
  onSelectCategory: (category: ProjectCategory) => void;
  onOpenAddModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeCategory,
  onSelectCategory,
  onOpenAddModal,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { name: 'Karya Portfolio', id: 'portfolio' },
    { name: 'Keahlian', id: 'skills' },
    { name: 'Interaktif Studio', id: 'showcase' },
    { name: 'Pengalaman', id: 'experience' },
    { name: 'Kontak', id: 'contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-black/40 backdrop-blur-xl border-b border-white/10 shadow-2xl py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 p-0.5 shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#0a0b10] rounded-[10px] flex items-center justify-center">
                <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-300 text-lg">
                  FS
                </span>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5 font-bold text-slate-100 tracking-tight text-lg">
                Fadli Santoso
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" title="Tersedia untuk proyek"></span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span className="flex items-center gap-1 text-indigo-400">
                  <Code className="w-3 h-3" /> Dev & Systems
                </span>
                <span className="text-slate-600">•</span>
                <span className="flex items-center gap-1 text-purple-400">
                  <Palette className="w-3 h-3" /> IT Jaringan
                </span>
              </div>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-white/[0.04] p-1.5 rounded-full border border-white/10 backdrop-blur-md">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="px-4 py-1.5 rounded-full text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
              >
                {link.name}
              </button>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={onOpenAddModal}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs font-medium text-slate-200 transition-all cursor-pointer hover:border-white/20 backdrop-blur-md"
              title="Tambah karya portofolio baru"
            >
              <FolderPlus className="w-3.5 h-3.5 text-indigo-400" />
              <span>Tambah Karya</span>
            </button>

            <button
              onClick={() => scrollToSection('contact')}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600/90 hover:bg-indigo-500 text-white text-xs font-semibold shadow-lg shadow-indigo-600/30 border border-indigo-400/30 backdrop-blur-md transition-all hover:scale-[1.02] cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Hubungi Saya</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onOpenAddModal}
              className="p-2 rounded-lg bg-slate-800 text-indigo-400 border border-slate-700"
              title="Tambah Karya"
            >
              <FolderPlus className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 hover:text-white cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-800 bg-slate-900/95 backdrop-blur-xl px-4 pt-4 pb-6 mt-2 space-y-3">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium text-slate-200 hover:bg-slate-800 hover:text-indigo-400 transition-colors cursor-pointer"
              >
                {link.name}
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-800 flex flex-col gap-2">
            <button
              onClick={() => {
                onSelectCategory('all');
                scrollToSection('portfolio');
              }}
              className="w-full py-2.5 px-4 rounded-xl bg-slate-800 text-slate-200 text-xs font-semibold flex items-center justify-between cursor-pointer"
            >
              <span>Semua Karya</span>
              <span className="text-xs bg-slate-700 px-2 py-0.5 rounded-full text-slate-400">All</span>
            </button>
            <button
              onClick={() => {
                onSelectCategory('web_app');
                scrollToSection('portfolio');
              }}
              className="w-full py-2.5 px-4 rounded-xl bg-indigo-950/40 text-indigo-300 border border-indigo-800/40 text-xs font-semibold flex items-center justify-between cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <Code className="w-4 h-4 text-indigo-400" /> Aplikasi & Jaringan
              </span>
              <span className="text-xs bg-indigo-900/60 px-2 py-0.5 rounded-full text-indigo-300">Dev</span>
            </button>
            <button
              onClick={() => {
                onSelectCategory('graphic_design');
                scrollToSection('portfolio');
              }}
              className="w-full py-2.5 px-4 rounded-xl bg-pink-950/40 text-pink-300 border border-pink-800/40 text-xs font-semibold flex items-center justify-between cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <Palette className="w-4 h-4 text-pink-400" /> Multimedia & Kreatif
              </span>
              <span className="text-xs bg-pink-900/60 px-2 py-0.5 rounded-full text-pink-300">Design</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
