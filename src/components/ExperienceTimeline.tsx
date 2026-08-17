import React from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle2, GraduationCap, Award } from 'lucide-react';
import { TIMELINE_ITEMS } from '../data/portfolioData';

export const ExperienceTimeline: React.FC = () => {
  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-indigo-300 text-xs font-semibold backdrop-blur-md">
            <Briefcase className="w-3.5 h-3.5 text-indigo-400" />
            <span>Pengalaman Karir & Pendidikan</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Perjalanan Profesional & Rekam Jejak
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Pengalaman kerja dalam IT Jaringan, administrasi sistem, operasional bisnis, serta pengembangan perangkat lunak modern.
          </p>
        </div>

        {/* Timeline Line & Items */}
        <div className="relative border-l-2 border-white/10 ml-4 sm:ml-32 space-y-12">
          {TIMELINE_ITEMS.map((item, idx) => {
            const isEducation = item.type === 'education';
            const isFreelance = item.type === 'freelance';

            return (
              <div key={item.id} className="relative pl-6 sm:pl-10 group">
                
                {/* Period Badge on Left (for larger screens) */}
                <div className="hidden sm:block absolute -left-36 top-1.5 w-28 text-right">
                  <span className="text-xs font-bold text-indigo-300 bg-white/[0.05] border border-white/10 px-2.5 py-1 rounded-full inline-block backdrop-blur-md">
                    {item.period}
                  </span>
                </div>

                {/* Timeline Dot Node */}
                <div className={`absolute -left-[17px] top-1.5 w-8 h-8 rounded-full border-4 border-[#0a0b10] flex items-center justify-center transition-transform group-hover:scale-110 shadow-lg ${
                  isEducation
                    ? 'bg-purple-600 text-white'
                    : isFreelance
                    ? 'bg-pink-600 text-white'
                    : 'bg-indigo-600 text-white'
                }`}>
                  {isEducation ? <GraduationCap className="w-3.5 h-3.5" /> : <Briefcase className="w-3.5 h-3.5" />}
                </div>

                {/* Card Item Content */}
                <div className="p-6 rounded-[24px] glass-card shadow-2xl space-y-4">
                  
                  {/* Period for mobile */}
                  <div className="sm:hidden inline-block text-xs font-bold text-indigo-300 bg-white/[0.05] border border-white/10 px-2.5 py-1 rounded-full">
                    {item.period}
                  </div>

                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">
                        {item.role}
                      </h3>
                      <span className="text-xs font-medium text-slate-400 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-500" />
                        {item.location}
                      </span>
                    </div>

                    <div className="text-sm font-semibold text-indigo-400">
                      {item.company}
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Key Achievements */}
                  {item.achievements.length > 0 && (
                    <div className="space-y-1.5 pt-2 border-t border-white/10">
                      <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                        Pencapaian Utama:
                      </div>
                      <ul className="space-y-1">
                        {item.achievements.map((ach, aIdx) => (
                          <li key={aIdx} className="text-xs text-slate-300 flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{ach}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Skills tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {item.skills.map((sk, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/10 text-[11px] font-medium text-slate-300"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>

                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
