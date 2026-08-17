import React, { useState } from 'react';
import { X, FolderPlus, Code, Palette, Image as ImageIcon, Link, Sparkles } from 'lucide-react';
import { Project } from '../types';

interface AddProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddProject: (project: Project) => void;
}

const PRESET_IMAGES = [
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1559525839-b18514d33581?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=1200&q=80'
];

export const AddProjectModal: React.FC<AddProjectModalProps> = ({ isOpen, onClose, onAddProject }) => {
  if (!isOpen) return null;

  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [category, setCategory] = useState<'web_app' | 'graphic_design'>('web_app');
  const [subCategory, setSubCategory] = useState('SaaS & Web Application');
  const [description, setDescription] = useState('');
  const [fullDescription, setFullDescription] = useState('');
  const [image, setImage] = useState(PRESET_IMAGES[0]);
  const [tagsInput, setTagsInput] = useState('React, Tailwind CSS, TypeScript');
  const [year, setYear] = useState('2026');
  const [client, setClient] = useState('Klien Kustom');
  const [role, setRole] = useState('Creator & Developer');
  const [demoUrl, setDemoUrl] = useState('');
  const [githubUrl, setGithubUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) {
      alert('Mohon isi judul dan deskripsi proyek.');
      return;
    }

    const tagsArray = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    const newProject: Project = {
      id: `custom-${Date.now()}`,
      title,
      subtitle: subtitle || subCategory,
      category,
      subCategory,
      description,
      fullDescription: fullDescription || description,
      image,
      tags: tagsArray.length > 0 ? tagsArray : ['Web', 'Design'],
      year,
      client,
      role,
      demoUrl: demoUrl || undefined,
      githubUrl: githubUrl || undefined,
      featured: true
    };

    onAddProject(newProject);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xl overflow-y-auto">
      <div
        className="relative w-full max-w-2xl glass-panel rounded-[28px] shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col border border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-white/[0.04] backdrop-blur-xl sticky top-0 z-20">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-500/20 text-indigo-400 border border-indigo-400/30">
              <FolderPlus className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white">
                Tambah Karya Portofolio Baru
              </h2>
              <p className="text-xs text-slate-400">Tambahkan aplikasi web, utilitas jaringan, atau multimedia Anda</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/[0.08] text-slate-300 hover:text-white hover:bg-white/[0.15] border border-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5 custom-scrollbar">
          
          {/* Category Selector */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300">Pilih Kategori Karya *</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setCategory('web_app');
                  setSubCategory('SaaS & Web Application');
                  setTagsInput('React, Tailwind CSS, TypeScript, Node.js');
                }}
                className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer backdrop-blur-md ${
                  category === 'web_app'
                    ? 'bg-indigo-600 text-white border-indigo-500 shadow-lg shadow-indigo-600/30'
                    : 'bg-white/[0.04] text-slate-400 border-white/10 hover:text-white'
                }`}
              >
                <Code className="w-4 h-4 text-indigo-400" />
                <span>Aplikasi & Jaringan</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setCategory('graphic_design');
                  setSubCategory('Brand Identity & Packaging');
                  setTagsInput('Adobe Illustrator, Photoshop, Figma, Vector');
                }}
                className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer backdrop-blur-md ${
                  category === 'graphic_design'
                    ? 'bg-purple-600 text-white border-purple-500 shadow-lg shadow-purple-600/30'
                    : 'bg-white/[0.04] text-slate-400 border-white/10 hover:text-white'
                }`}
              >
                <Palette className="w-4 h-4 text-purple-400" />
                <span>Multimedia & Kreatif</span>
              </button>
            </div>
          </div>

          {/* Title & Subcategory */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300">Judul Karya *</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Contoh: Toko Online Modern atau Branding Cafe"
                className="w-full px-3.5 py-2 rounded-xl glass-input text-xs text-white placeholder-slate-500 focus:ring-1 focus:ring-indigo-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300">Sub-Kategori</label>
              <input
                type="text"
                value={subCategory}
                onChange={(e) => setSubCategory(e.target.value)}
                placeholder="Contoh: E-Commerce, SaaS, Logo & Brand"
                className="w-full px-3.5 py-2 rounded-xl glass-input text-xs text-white placeholder-slate-500 focus:ring-1 focus:ring-indigo-500"
              />
            </div>
          </div>

          {/* Descriptions */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300">Deskripsi Singkat *</label>
            <input
              type="text"
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Ringkasan singkat 1-2 kalimat..."
              className="w-full px-3.5 py-2 rounded-xl glass-input text-xs text-white placeholder-slate-500 focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300">Deskripsi Lengkap Studi Kasus</label>
            <textarea
              rows={3}
              value={fullDescription}
              onChange={(e) => setFullDescription(e.target.value)}
              placeholder="Jelaskan detail proyek, tantangan, dan hasil akhir..."
              className="w-full px-3.5 py-2 rounded-xl glass-input text-xs text-white placeholder-slate-500 focus:ring-1 focus:ring-indigo-500 resize-none"
            ></textarea>
          </div>

          {/* Preset Image Selection */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300 flex items-center justify-between">
              <span>Pilih Gambar Pratinjau Proyek</span>
              <span className="text-[10px] text-slate-400">Preset Sampul</span>
            </label>
            <div className="grid grid-cols-6 gap-2">
              {PRESET_IMAGES.map((imgUrl, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={() => setImage(imgUrl)}
                  className={`relative aspect-square rounded-lg overflow-hidden border-2 cursor-pointer ${
                    image === imgUrl ? 'border-indigo-500 ring-2 ring-indigo-500/50' : 'border-white/10 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={imgUrl} alt="Preset" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>

            <input
              type="text"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="Atau masukkan URL Gambar Kustom (https://...)"
              className="w-full px-3.5 py-2 rounded-xl glass-input text-xs font-mono text-slate-300"
            />
          </div>

          {/* Tags / Stack */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300">Tag & Alat (Dipisahkan Koma)</label>
            <input
              type="text"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              placeholder="React, Tailwind, Illustrator, Figma"
              className="w-full px-3.5 py-2 rounded-xl glass-input text-xs text-white placeholder-slate-500 focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          {/* Year & Client */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300">Tahun Pembuatan</label>
              <input
                type="text"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl glass-input text-xs text-white"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300">Nama Klien / Perusahaan</label>
              <input
                type="text"
                value={client}
                onChange={(e) => setClient(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl glass-input text-xs text-white"
              />
            </div>
          </div>

          {/* Demo URLs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300">URL Live Demo (Opsional)</label>
              <input
                type="text"
                value={demoUrl}
                onChange={(e) => setDemoUrl(e.target.value)}
                placeholder="https://myproject.com"
                className="w-full px-3.5 py-2 rounded-xl glass-input text-xs text-white"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300">URL Source Code / Behance (Opsional)</label>
              <input
                type="text"
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
                placeholder="https://github.com/..."
                className="w-full px-3.5 py-2 rounded-xl glass-input text-xs text-white"
              />
            </div>
          </div>

          {/* Submit */}
          <div className="pt-4 border-t border-white/10 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] text-slate-300 text-xs font-semibold border border-white/10"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 flex items-center gap-1.5 cursor-pointer border border-indigo-400/30"
            >
              <Sparkles className="w-4 h-4" />
              <span>Simpan Ke Portofolio</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
