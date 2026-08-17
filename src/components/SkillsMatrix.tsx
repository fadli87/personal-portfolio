import React, { useState } from 'react';
import { Code, Palette, Award, CheckCircle2, Terminal, Cpu, PenTool, Image, Layout, Type, Globe, Server, FileCode, GitBranch, Printer } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export const SkillsMatrix: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'dev' | 'design'>('all');

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code': return <Code className="w-5 h-5 text-indigo-400" />;
      case 'FileCode': return <FileCode className="w-5 h-5 text-indigo-400" />;
      case 'Palette': return <Palette className="w-5 h-5 text-purple-400" />;
      case 'Server': return <Server className="w-5 h-5 text-indigo-400" />;
      case 'Globe': return <Globe className="w-5 h-5 text-indigo-400" />;
      case 'GitBranch': return <GitBranch className="w-5 h-5 text-indigo-400" />;
      case 'PenTool': return <PenTool className="w-5 h-5 text-purple-400" />;
      case 'Image': return <Image className="w-5 h-5 text-purple-400" />;
      case 'Layout': return <Layout className="w-5 h-5 text-purple-400" />;
      case 'Type': return <Type className="w-5 h-5 text-purple-400" />;
      case 'Printer': return <Printer className="w-5 h-5 text-purple-400" />;
      default: return <Award className="w-5 h-5 text-indigo-400" />;
    }
  };

  return (
    <section id="skills" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-indigo-300 text-xs font-semibold backdrop-blur-md">
            <Cpu className="w-3.5 h-3.5 text-indigo-400" />
            <span>Keahlian & Teknologi</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Kombinasi Spesialisasi Jaringan & Aplikasi
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Penguasaan mendalam atas administrasi jaringan IT dan pengembangan aplikasi web/mobile modern.
          </p>

          {/* Filter Tabs */}
          <div className="flex items-center justify-center gap-2 pt-4">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'bg-white/[0.04] text-slate-400 border border-white/10 hover:text-white backdrop-blur-md'
              }`}
            >
              Semua Keahlian
            </button>
            <button
              onClick={() => setActiveTab('dev')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'dev'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'bg-white/[0.04] text-slate-400 border border-white/10 hover:text-white backdrop-blur-md'
              }`}
            >
              <Code className="w-3.5 h-3.5 text-indigo-400" />
              <span>Aplikasi & Jaringan</span>
            </button>
            <button
              onClick={() => setActiveTab('design')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'design'
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30'
                  : 'bg-white/[0.04] text-slate-400 border border-white/10 hover:text-white backdrop-blur-md'
              }`}
            >
              <Palette className="w-3.5 h-3.5 text-purple-400" />
              <span>Operasional & Kreatif</span>
            </button>
          </div>
        </div>

        {/* Skill Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {SKILL_CATEGORIES.filter(cat => activeTab === 'all' || cat.type === activeTab).map((category, catIdx) => (
            <div
              key={catIdx}
              className="p-6 sm:p-8 rounded-[28px] glass-panel shadow-2xl space-y-6"
            >
              {/* Category Header */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl ${category.type === 'dev' ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-400/30' : 'bg-purple-500/20 text-purple-400 border border-purple-400/30'}`}>
                    {category.type === 'dev' ? <Code className="w-5 h-5" /> : <Palette className="w-5 h-5" />}
                  </div>
                  <h3 className="text-lg font-bold text-white">
                    {category.title}
                  </h3>
                </div>
                <span className="text-xs text-slate-400 font-medium">
                  {category.skills.length} Perangkat/Stack
                </span>
              </div>

              {/* Skills List */}
              <div className="space-y-4">
                {category.skills.map((skill, skillIdx) => (
                  <div key={skillIdx} className="space-y-2 group">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 rounded-lg bg-white/[0.05] border border-white/10 group-hover:scale-110 transition-transform">
                          {getIcon(skill.iconName)}
                        </div>
                        <span className="font-bold text-slate-200 group-hover:text-white transition-colors">
                          {skill.name}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] text-slate-300 bg-white/[0.05] px-2.5 py-0.5 rounded-full border border-white/10">
                          {skill.experience}
                        </span>
                        <span className="font-bold text-indigo-400">
                          {skill.level}%
                        </span>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full h-2 rounded-full bg-white/[0.05] border border-white/5 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-1000 ${
                          category.type === 'dev'
                            ? 'bg-gradient-to-r from-indigo-500 to-indigo-400'
                            : 'bg-gradient-to-r from-purple-500 to-indigo-400'
                        }`}
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>

                    <p className="text-[11px] text-slate-400 pl-8 leading-tight">
                      {skill.description}
                    </p>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
