import React from 'react';
import { Code, Palette, ExternalLink, Eye, Calendar, Sparkles } from 'lucide-react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  onSelectProject: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelectProject }) => {
  const isWebApp = project.category === 'web_app';

  return (
    <div
      onClick={() => onSelectProject(project)}
      className="group relative rounded-[24px] glass-card flex flex-col overflow-hidden cursor-pointer"
    >
      {/* Featured Ribbon Badge */}
      {project.featured && (
        <div className="absolute top-3 right-3 z-20 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/40 backdrop-blur-md text-[10px] font-bold text-indigo-300 shadow-md flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-indigo-400" />
          <span>Unggulan</span>
        </div>
      )}

      {/* Thumbnail Container */}
      <div className="relative aspect-16/10 overflow-hidden bg-black/40 border-b border-white/10">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0b10] via-transparent to-transparent opacity-80 group-hover:opacity-50 transition-opacity"></div>

        {/* Hover Action Overlay Button */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-xs">
          <span className="px-4 py-2 rounded-xl bg-white/[0.1] border border-white/20 text-xs font-semibold text-white shadow-lg flex items-center gap-2 group-hover:scale-105 transition-transform backdrop-blur-md">
            <Eye className="w-4 h-4 text-indigo-400" />
            <span>Lihat Studi Kasus</span>
          </span>
        </div>

        {/* Category Pill Tag */}
        <div className="absolute bottom-3 left-3 flex items-center gap-2 z-10">
          <span
            className={`px-3 py-1 rounded-full text-[11px] font-bold flex items-center gap-1.5 shadow-md backdrop-blur-md ${
              isWebApp
                ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-400/30'
                : 'bg-purple-500/20 text-purple-300 border border-purple-400/30'
            }`}
          >
            {isWebApp ? (
              <Code className="w-3.5 h-3.5 text-indigo-400" />
            ) : (
              <Palette className="w-3.5 h-3.5 text-purple-400" />
            )}
            <span>{isWebApp ? 'Aplikasi Web' : 'Desain Grafis'}</span>
          </span>

          <span className="px-2.5 py-1 rounded-full bg-black/50 border border-white/10 text-[11px] text-slate-300 flex items-center gap-1 backdrop-blur-md">
            <Calendar className="w-3 h-3 text-slate-400" />
            {project.year}
          </span>
        </div>
      </div>

      {/* Content Container */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        
        <div className="space-y-2">
          {/* Subcategory Label */}
          <div className="tag-pill">
            {project.subCategory}
          </div>

          {/* Title */}
          <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors line-clamp-1 pt-1">
            {project.title}
          </h3>

          {/* Subtitle / Short Description */}
          <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
            {project.description}
          </p>
        </div>

        {/* Tags & Action Row */}
        <div className="space-y-3 pt-2 border-t border-white/10">
          
          {/* Tags list */}
          <div className="flex flex-wrap gap-1.5">
            {project.tags.slice(0, 4).map((tag, idx) => (
              <span
                key={idx}
                className="px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/10 text-[11px] text-slate-300 font-medium"
              >
                {tag}
              </span>
            ))}
            {project.tags.length > 4 && (
              <span className="px-2 py-0.5 rounded-full bg-white/[0.03] text-[10px] text-slate-400 border border-white/5">
                +{project.tags.length - 4}
              </span>
            )}
          </div>

          {/* Bottom Action Footer */}
          <div className="flex items-center justify-between text-xs pt-1">
            <span className="text-slate-400 text-[11px] font-medium">
              Client: <span className="text-slate-200">{project.client || 'Mandiri'}</span>
            </span>

            <div className="flex items-center gap-2">
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="p-1.5 rounded-lg bg-white/[0.08] hover:bg-indigo-600 text-slate-300 hover:text-white transition-colors border border-white/10"
                  title="Buka Live Demo"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
