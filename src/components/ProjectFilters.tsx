import React from 'react';
import { Search, Code, Palette, Grid, Filter, FolderPlus, X } from 'lucide-react';
import { ProjectCategory } from '../types';

interface ProjectFiltersProps {
  activeCategory: ProjectCategory;
  onSelectCategory: (category: ProjectCategory) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedTag: string | null;
  onSelectTag: (tag: string | null) => void;
  availableTags: string[];
  totalCount: number;
  filteredCount: number;
  onOpenAddModal: () => void;
}

export const ProjectFilters: React.FC<ProjectFiltersProps> = ({
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  selectedTag,
  onSelectTag,
  availableTags,
  totalCount,
  filteredCount,
  onOpenAddModal,
}) => {
  return (
    <div className="space-y-6">
      
      {/* Top Bar: Categories & Search */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
        
        {/* Category Tabs */}
        <div className="flex items-center p-1.5 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-md overflow-x-auto scrollbar-none">
          
          <button
            onClick={() => onSelectCategory('all')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/10'
            }`}
          >
            <Grid className="w-4 h-4" />
            <span>Semua Karya</span>
            <span className={`px-2 py-0.5 rounded-full text-[10px] ${
              activeCategory === 'all' ? 'bg-white/20 text-white' : 'bg-white/10 text-slate-300'
            }`}>
              {totalCount}
            </span>
          </button>

          <button
            onClick={() => onSelectCategory('web_app')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
              activeCategory === 'web_app'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/10'
            }`}
          >
            <Code className="w-4 h-4 text-indigo-400" />
            <span>Aplikasi & Jaringan</span>
          </button>

          <button
            onClick={() => onSelectCategory('graphic_design')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
              activeCategory === 'graphic_design'
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/10'
            }`}
          >
            <Palette className="w-4 h-4 text-purple-400" />
            <span>Multimedia & Kreatif</span>
          </button>

        </div>

        {/* Right Side Controls: Search + Add */}
        <div className="flex items-center gap-3">
          
          {/* Search Bar */}
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Cari kata kunci, teknologi, atau alat..."
              className="w-full pl-10 pr-9 py-2.5 rounded-xl glass-input text-xs sm:text-sm placeholder-slate-400 focus:ring-1 focus:ring-indigo-500 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Add New Project Button */}
          <button
            onClick={onOpenAddModal}
            className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs sm:text-sm font-semibold text-slate-200 hover:text-white transition-all cursor-pointer whitespace-nowrap backdrop-blur-md"
          >
            <FolderPlus className="w-4 h-4 text-indigo-400" />
            <span>Tambah Karya Baru</span>
          </button>

        </div>

      </div>

      {/* Tech Stack & Tool Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 pt-1">
        <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium mr-1">
          <Filter className="w-3.5 h-3.5" />
          <span>Filter Tag:</span>
        </div>

        {selectedTag && (
          <button
            onClick={() => onSelectTag(null)}
            className="flex items-center gap-1 px-3 py-1 rounded-lg bg-indigo-500/20 border border-indigo-500/50 text-indigo-300 text-xs font-semibold cursor-pointer"
          >
            <span>Semua Tag</span>
            <X className="w-3 h-3" />
          </button>
        )}

        {availableTags.slice(0, 10).map((tag) => {
          const isSelected = selectedTag === tag;
          return (
            <button
              key={tag}
              onClick={() => onSelectTag(isSelected ? null : tag)}
              className={`px-3.5 py-1 rounded-full text-xs font-medium transition-all cursor-pointer ${
                isSelected
                  ? 'bg-indigo-600 text-white font-semibold shadow-md shadow-indigo-600/30'
                  : 'bg-white/[0.04] text-slate-300 border border-white/10 hover:border-white/20 hover:text-white backdrop-blur-md'
              }`}
            >
              {tag}
            </button>
          );
        })}
      </div>

      {/* Showing count indicator */}
      {(searchQuery || selectedTag || activeCategory !== 'all') && (
        <div className="flex items-center justify-between text-xs text-slate-400 bg-white/[0.03] px-4 py-2.5 rounded-2xl border border-white/10 backdrop-blur-md">
          <span>
            Menampilkan <strong className="text-white">{filteredCount}</strong> dari <strong className="text-white">{totalCount}</strong> karya
          </span>
          <button
            onClick={() => {
              onSelectCategory('all');
              onSearchChange('');
              onSelectTag(null);
            }}
            className="text-indigo-400 hover:underline cursor-pointer font-medium"
          >
            Reset Filter
          </button>
        </div>
      )}

    </div>
  );
};
