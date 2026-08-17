import React, { useState } from 'react';
import { Mail, Send, CheckCircle2, MessageSquare, Copy, Check, Sparkles, Code, Palette, PhoneCall, ExternalLink } from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'both',
    budget: 'Rp 5 - 15 Juta',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert('Mohon isi nama, email, dan pesan Anda.');
      return;
    }
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        projectType: 'both',
        budget: 'Rp 5 - 15 Juta',
        message: ''
      });
    }, 5000);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      
      {/* Glow Ambient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-indigo-600/10 via-purple-600/10 to-pink-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-emerald-300 text-xs font-semibold backdrop-blur-md">
            <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
            <span>Kontak & Diskusi Proyek</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Mari Wujudkan Proyek Impian Anda
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Punya ide aplikasi web baru atau butuh perancangan identitas desain grafis? Kirimkan pesan atau diskusi langsung melalui kontak saya.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="p-6 sm:p-8 rounded-[28px] glass-panel shadow-2xl space-y-6">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-400" />
                <span>Saluran Komunikasi Langsung</span>
              </h3>

              {/* Email Card */}
              <div className="p-4 rounded-2xl glass-card space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <Mail className="w-4 h-4 text-indigo-400" />
                    <span>Email Resmi</span>
                  </span>
                  <button
                    onClick={handleCopyEmail}
                    className="text-indigo-400 hover:text-indigo-300 flex items-center gap-1 text-[11px] font-semibold cursor-pointer"
                  >
                    {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedEmail ? 'Tersalin' : 'Salin Email'}</span>
                  </button>
                </div>
                <div className="text-sm font-bold text-white font-mono">
                  {PROFILE_INFO.email}
                </div>
              </div>

              {/* WhatsApp Quick Chat */}
              <a
                href={PROFILE_INFO.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-400/20 hover:border-emerald-400/40 transition-all flex items-center justify-between group cursor-pointer block backdrop-blur-md"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400">
                    <PhoneCall className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white group-hover:text-emerald-300 transition-colors">
                      Diskusi Cepat via WhatsApp
                    </div>
                    <div className="text-[11px] text-slate-400">
                      Respon instan untuk konsultasi awal
                    </div>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-emerald-400 group-hover:translate-x-1 transition-transform" />
              </a>

              {/* Social Portfolio Links */}
              <div className="space-y-3 pt-2 border-t border-white/10">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Jejaring Digital & Portofolio
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <a
                    href={PROFILE_INFO.github}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-200 flex items-center justify-between font-medium transition-colors backdrop-blur-md"
                  >
                    <span>GitHub Repo</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                  </a>
                  <a
                    href={PROFILE_INFO.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-200 flex items-center justify-between font-medium transition-colors backdrop-blur-md"
                  >
                    <span>LinkedIn</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                  </a>
                  <a
                    href="https://www.youtube.com/@KangOjolCilacap"
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-200 flex items-center justify-between font-medium transition-colors backdrop-blur-md"
                  >
                    <span>YouTube Channel</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                  </a>
                  <a
                    href="https://www.instagram.com/fsilverberg_"
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-200 flex items-center justify-between font-medium transition-colors backdrop-blur-md"
                  >
                    <span>Instagram Profile</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                  </a>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            
            <div className="p-8 rounded-[28px] glass-panel shadow-2xl space-y-6">
              <h3 className="text-lg font-bold text-white">
                Kirim Formulir Pesan
              </h3>

              {submitted ? (
                <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-400/20 text-center space-y-3 backdrop-blur-md">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h4 className="text-base font-bold text-white">Pesan Anda Berhasil Terkirim!</h4>
                  <p className="text-xs text-emerald-200 max-w-sm mx-auto">
                    Terima kasih telah menghubungi saya. Saya akan merespon pesan Anda dalam waktu kurang dari 24 jam.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  
                  {/* Name & Email Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-300">Nama Lengkap *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Contoh: Budi Santoso"
                        className="w-full px-4 py-2.5 rounded-xl glass-input text-xs sm:text-sm text-white placeholder-slate-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-300">Alamat Email *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="nama@perusahaan.com"
                        className="w-full px-4 py-2.5 rounded-xl glass-input text-xs sm:text-sm text-white placeholder-slate-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                  </div>

                  {/* Project Type Buttons */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-300">Tipe Layanan Proyek</label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {[
                        { id: 'web_app', label: 'Aplikasi Web', icon: Code },
                        { id: 'graphic_design', label: 'Desain Grafis', icon: Palette },
                        { id: 'both', label: 'Keduanya (Full)', icon: Sparkles },
                        { id: 'consultation', label: 'Konsultasi', icon: MessageSquare }
                      ].map((type) => {
                        const IconComponent = type.icon;
                        const isSelected = formData.projectType === type.id;
                        return (
                          <button
                            type="button"
                            key={type.id}
                            onClick={() => setFormData({ ...formData, projectType: type.id as any })}
                            className={`p-2.5 rounded-xl border text-left text-xs font-semibold flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer backdrop-blur-md ${
                              isSelected
                                ? 'bg-indigo-600 text-white border-indigo-500 shadow-lg shadow-indigo-600/30'
                                : 'bg-white/[0.04] text-slate-300 border-white/10 hover:border-white/20'
                            }`}
                          >
                            <IconComponent className="w-4 h-4" />
                            <span>{type.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Budget Selector */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300">Perkiraan Anggaran Proyek</label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl glass-input text-xs sm:text-sm text-white focus:ring-1 focus:ring-indigo-500 bg-[#0a0b10]"
                    >
                      <option value="< Rp 5 Juta" className="bg-[#0a0b10] text-white">&lt; Rp 5 Juta (Mikro / Desain Sederhana)</option>
                      <option value="Rp 5 - 15 Juta" className="bg-[#0a0b10] text-white">Rp 5 - 15 Juta (Standar Aplikasi / Branding)</option>
                      <option value="Rp 15 - 30 Juta" className="bg-[#0a0b10] text-white">Rp 15 - 30 Juta (SaaS Full-Stack / Branding Lengkap)</option>
                      <option value="> Rp 30 Juta" className="bg-[#0a0b10] text-white">&gt; Rp 30 Juta (Proyek Skala Enterprise)</option>
                    </select>
                  </div>

                  {/* Message Input */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300">Detail Pesan & Kebutuhan Proyek *</label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Jelaskan kebutuhan aplikasi web atau desain grafis yang Anda inginkan..."
                      className="w-full px-4 py-2.5 rounded-xl glass-input text-xs sm:text-sm text-white placeholder-slate-500 focus:ring-1 focus:ring-indigo-500 resize-none"
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-xl shadow-indigo-600/30 border border-indigo-400/30 flex items-center justify-center gap-2 hover:scale-[1.01] transition-all cursor-pointer backdrop-blur-md"
                  >
                    <Send className="w-4 h-4" />
                    <span>Kirim Pesan Diskusi</span>
                  </button>

                </form>
              )}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
