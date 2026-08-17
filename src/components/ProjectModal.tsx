import React, { useState } from 'react';
import { X, Code, Palette, ExternalLink, Github, CheckCircle2, Calendar, User, Briefcase, Award, Layers, Sparkles, Copy, Check } from 'lucide-react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  const isWebApp = project.category === 'web_app';
  const gallery = project.galleryImages && project.galleryImages.length > 0
    ? project.galleryImages
    : [project.image];

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'case_study' | 'interactive'>('case_study');

  const handleCopyHex = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-black/80 backdrop-blur-xl overflow-y-auto">
      
      {/* Modal Container */}
      <div
        className="relative w-full max-w-4xl glass-panel rounded-[28px] shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col border border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Sticky Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-white/[0.04] backdrop-blur-xl sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <span
              className={`p-2 rounded-xl text-xs font-bold ${
                isWebApp ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-400/30' : 'bg-purple-500/20 text-purple-400 border border-purple-400/30'
              }`}
            >
              {isWebApp ? <Code className="w-4 h-4" /> : <Palette className="w-4 h-4" />}
            </span>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white line-clamp-1">
                {project.title}
              </h2>
              <p className="text-xs text-slate-400">{project.subCategory}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/[0.08] text-slate-300 hover:text-white hover:bg-white/[0.15] transition-colors cursor-pointer border border-white/10"
            aria-label="Tutup modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Content Body */}
        <div className="p-6 overflow-y-auto space-y-8 custom-scrollbar">
          
          {/* Main Image Gallery Showcase */}
          <div className="space-y-3">
            <div className="relative aspect-16/9 rounded-2xl overflow-hidden bg-black/40 border border-white/10 shadow-xl">
              <img
                src={gallery[activeImageIndex]}
                alt={project.title}
                className="w-full h-full object-cover transition-all duration-300"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Thumbnail Gallery Picker */}
            {gallery.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {gallery.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-20 h-14 rounded-xl overflow-hidden border-2 transition-all cursor-pointer shrink-0 ${
                      activeImageIndex === idx ? 'border-indigo-500 ring-2 ring-indigo-500/30' : 'border-white/10 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={imgUrl} alt="Thumbnail" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Quick Specifications Metadata Box */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-2xl glass-card border border-white/10">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <Briefcase className="w-3.5 h-3.5 text-indigo-400" />
                <span>Klien</span>
              </div>
              <div className="text-xs font-semibold text-white">{project.client || 'Mandiri'}</div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <User className="w-3.5 h-3.5 text-purple-400" />
                <span>Peran</span>
              </div>
              <div className="text-xs font-semibold text-white">{project.role}</div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                <span>Tahun</span>
              </div>
              <div className="text-xs font-semibold text-white">{project.year}</div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <Award className="w-3.5 h-3.5 text-amber-400" />
                <span>Tipe Proyek</span>
              </div>
              <div className="text-xs font-semibold text-white capitalize">{isWebApp ? 'Aplikasi Web' : 'Desain Grafis'}</div>
            </div>
          </div>

          {/* Mode Tabs: Case Study vs Interactive Simulator */}
          <div className="flex border-b border-white/10">
            <button
              onClick={() => setActiveTab('case_study')}
              className={`pb-3 px-4 text-xs font-bold border-b-2 transition-all cursor-pointer ${
                activeTab === 'case_study'
                  ? 'border-indigo-500 text-indigo-400'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              Studi Kasus & Detail
            </button>
            <button
              onClick={() => setActiveTab('interactive')}
              className={`pb-3 px-4 text-xs font-bold border-b-2 transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'interactive'
                  ? 'border-indigo-500 text-indigo-400'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              <span>{isWebApp ? 'Simulasi Demo Live' : 'Elemen Desain & Palet Warna'}</span>
            </button>
          </div>

          {/* TAB 1: CASE STUDY CONTENT */}
          {activeTab === 'case_study' && (
            <div className="space-y-6">
              
              {/* Full Description */}
              <div className="space-y-2">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider text-indigo-400">
                  Ringkasan Proyek
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {project.fullDescription || project.description}
                </p>
              </div>

              {/* Challenge & Solution Grid */}
              {(project.challenge || project.solution) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {project.challenge && (
                    <div className="p-4 rounded-2xl glass-card space-y-2 border border-white/10">
                      <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                        <span>Tantangan Utama</span>
                      </h4>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {project.challenge}
                      </p>
                    </div>
                  )}

                  {project.solution && (
                    <div className="p-4 rounded-2xl glass-card space-y-2 border border-white/10">
                      <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                        <span>Solusi & Pendekatan</span>
                      </h4>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {project.solution}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Key Features (for Web Apps) or Deliverables (for Graphic Design) */}
              {isWebApp && project.features && (
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider text-indigo-400">
                    Fitur Utama Aplikasi
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {project.features.map((feat, idx) => (
                      <div key={idx} className="p-3 rounded-xl glass-card flex items-start gap-2 text-xs text-slate-300 border border-white/10">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {!isWebApp && project.deliverables && (
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider text-purple-400">
                    Materi & Hasil Desain (Deliverables)
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {project.deliverables.map((item, idx) => (
                      <div key={idx} className="p-3 rounded-xl glass-card flex items-start gap-2 text-xs text-slate-300 border border-white/10">
                        <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Impact & Results */}
              {project.results && project.results.length > 0 && (
                <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-400/20 space-y-3 backdrop-blur-md">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-300 flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-indigo-400" />
                    <span>Dampak & Hasil Pencapaian</span>
                  </h3>
                  <ul className="space-y-1.5">
                    {project.results.map((res, idx) => (
                      <li key={idx} className="text-xs text-indigo-200 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0"></span>
                        <span>{res}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Tech Stack or Design Toolbox */}
              <div className="space-y-2">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  {isWebApp ? 'Teknologi & Framework' : 'Alat & Software Desain'}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs font-semibold text-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: INTERACTIVE SIMULATOR / COLOR PALETTE */}
          {activeTab === 'interactive' && (
            <div className="space-y-6">
              
              {!isWebApp && project.colorPalette && (
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider text-purple-400 flex items-center gap-2">
                    <Palette className="w-4 h-4" />
                    <span>Palet Warna Utama Merek</span>
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                    {project.colorPalette.map((color, idx) => (
                      <div
                        key={idx}
                        onClick={() => handleCopyHex(color.hex)}
                        className="p-3 rounded-2xl glass-card border border-white/10 hover:border-white/20 transition-all cursor-pointer group space-y-2 text-center"
                      >
                        <div
                          className="w-full h-16 rounded-xl shadow-inner relative flex items-center justify-center"
                          style={{ backgroundColor: color.hex }}
                        >
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-black/80 text-white text-[10px] px-2 py-1 rounded-md font-mono">
                            {copiedHex === color.hex ? 'Copied!' : 'Klik Copy'}
                          </span>
                        </div>
                        <div>
                          <div className="text-xs font-bold text-white">{color.name}</div>
                          <div className="text-[11px] text-slate-400 font-mono">{color.hex}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {!isWebApp && project.typography && (
                <div className="p-4 rounded-2xl glass-card border border-white/10 space-y-2">
                  <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                    Sistem Tipografi
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.typography.map((font, idx) => (
                      <span key={idx} className="px-3 py-1.5 rounded-xl bg-white/[0.05] text-xs font-medium text-slate-200 border border-white/10">
                        {font}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Interactive Demo Player */}
              <div className="p-6 rounded-2xl glass-panel border border-white/10 space-y-4">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    Simulasi Pratinjau Interaktif
                  </span>
                  <span>{project.title}</span>
                </div>

                <div className="p-8 rounded-xl glass-card border border-white/10 text-center space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center mx-auto text-indigo-400">
                    {isWebApp ? <Layers className="w-8 h-8" /> : <Palette className="w-8 h-8" />}
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-base font-bold text-white">Pratinjau Aplikasi Live</h4>
                    <p className="text-xs text-slate-400 max-w-md mx-auto">
                      Anda dapat langsung mencoba demo langsung dari aplikasi ini atau mengunjungi repositori source code resmi.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs flex items-center gap-2 shadow-lg shadow-indigo-600/30 transition-all border border-indigo-400/30"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Buka Live Demo</span>
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-slate-200 font-semibold text-xs flex items-center gap-2 border border-white/10 transition-all"
                      >
                        <Github className="w-4 h-4" />
                        <span>Lihat Source Code</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>

            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-white/10 bg-white/[0.04] flex items-center justify-between text-xs backdrop-blur-xl">
          <span className="text-slate-400">
            Dibuat oleh <strong className="text-white">Fadli Santoso</strong>
          </span>

          <div className="flex items-center gap-3">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold flex items-center gap-1.5 transition-all shadow-md shadow-indigo-600/30"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] text-slate-300 hover:text-white font-semibold transition-all cursor-pointer border border-white/10"
            >
              Tutup
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
