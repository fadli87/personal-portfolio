import React, { useState, useEffect, useMemo } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectFilters } from './components/ProjectFilters';
import { ProjectCard } from './components/ProjectCard';
import { ProjectModal } from './components/ProjectModal';
import { InteractiveShowcase } from './components/InteractiveShowcase';
import { SkillsMatrix } from './components/SkillsMatrix';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { ContactSection } from './components/ContactSection';
import { AddProjectModal } from './components/AddProjectModal';
import { Footer } from './components/Footer';
import { INITIAL_PROJECTS } from './data/portfolioData';
import { Project, ProjectCategory } from './types';
import { Sparkles, Code, Palette, SearchX } from 'lucide-react';

const LOCAL_STORAGE_KEY = 'fadli_portfolio_projects_v1';

export default function App() {
  // Load projects from local storage or default initial data
  const [projects, setProjects] = useState<Project[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to load local storage projects', e);
    }
    return INITIAL_PROJECTS;
  });

  // Save projects to local storage
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(projects));
    } catch (e) {
      console.error('Failed to save to local storage', e);
    }
  }, [projects]);

  // Filtering states
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  // Modal states
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);

  // Collect available unique tags
  const availableTags = useMemo(() => {
    const tagsSet = new Set<string>();
    projects.forEach((p) => {
      p.tags.forEach((t) => tagsSet.add(t));
    });
    return Array.from(tagsSet);
  }, [projects]);

  // Filtered projects
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      // Category match
      if (activeCategory !== 'all' && project.category !== activeCategory) {
        return false;
      }

      // Tag match
      if (selectedTag && !project.tags.includes(selectedTag)) {
        return false;
      }

      // Search Query match
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const titleMatch = project.title.toLowerCase().includes(q);
        const subMatch = project.subtitle.toLowerCase().includes(q);
        const descMatch = project.description.toLowerCase().includes(q);
        const tagMatch = project.tags.some((t) => t.toLowerCase().includes(q));
        const subCatMatch = project.subCategory.toLowerCase().includes(q);
        if (!titleMatch && !subMatch && !descMatch && !tagMatch && !subCatMatch) {
          return false;
        }
      }

      return true;
    });
  }, [projects, activeCategory, selectedTag, searchQuery]);

  const handleAddProject = (newProject: Project) => {
    setProjects((prev) => [newProject, ...prev]);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0b10] text-[#f8fafc] font-sans antialiased selection:bg-indigo-500 selection:text-white relative overflow-x-hidden">
      {/* Frosted Glass Mesh Background */}
      <div className="mesh-bg" />

      <div className="relative z-10">
        {/* Sticky Navigation Header */}
        <Header
          activeCategory={activeCategory}
          onSelectCategory={(cat) => {
            setActiveCategory(cat);
            scrollToSection('portfolio');
          }}
          onOpenAddModal={() => setIsAddModalOpen(true)}
        />

      {/* Hero Section */}
      <Hero
        onExploreClick={() => scrollToSection('portfolio')}
        onContactClick={() => scrollToSection('contact')}
      />

      {/* Main Portfolio Projects Section */}
      <section id="portfolio" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-slate-800">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span>Galeri Portofolio Ringkas</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Aplikasi & Jaringan Sistem
            </h2>
            <p className="text-slate-400 text-sm max-w-2xl">
              Koleksi karya terbaik yang mencakup pengembangan aplikasi web, utilitas jaringan sistem, dan multimedia kreatif.
            </p>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <ProjectFilters
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedTag={selectedTag}
          onSelectTag={setSelectedTag}
          availableTags={availableTags}
          totalCount={projects.length}
          filteredCount={filteredProjects.length}
          onOpenAddModal={() => setIsAddModalOpen(true)}
        />

        {/* Projects Cards Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelectProject={setSelectedProject}
              />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center bg-slate-900/40 rounded-3xl border border-slate-800 space-y-4 max-w-lg mx-auto">
            <div className="w-12 h-12 rounded-2xl bg-slate-800 text-slate-400 flex items-center justify-center mx-auto">
              <SearchX className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-white">
                Tidak Ada Karya Yang Cocok
              </h3>
              <p className="text-xs text-slate-400">
                Tidak ada hasil untuk kata kunci atau tag yang Anda pilih. Coba sesuaikan filter atau reset kata kunci.
              </p>
            </div>
            <button
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
                setSelectedTag(null);
              }}
              className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold cursor-pointer"
            >
              Reset Filter
            </button>
          </div>
        )}

      </section>

      {/* Interactive Studio Sandbox */}
      <InteractiveShowcase />

      {/* Skills Matrix */}
      <SkillsMatrix />

      {/* Experience & Education Timeline */}
      <ExperienceTimeline />

      {/* Contact Section */}
      <ContactSection />

      {/* Footer */}
      <Footer />

      {/* Project Detail Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Add Custom Project Modal */}
      <AddProjectModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddProject={handleAddProject}
      />
      </div>
    </div>
  );
}
