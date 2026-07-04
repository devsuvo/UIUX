'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { projects } from '@/lib/data';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Search, SlidersHorizontal, ArrowRight, Grid, List, Calendar, Tag, Sparkles } from 'lucide-react';

const categories = [
  'All Projects',
  'UI Design',
  'UX Design',
  'Mobile Apps',
  'Web Design',
  'SaaS',
  'E-commerce',
  'Dashboard Design'
];

export default function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState('All Projects');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('Newest');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  // Filter & Sort Logic
  const filteredAndSortedProjects = useMemo(() => {
    let result = [...projects];

    // Filter by Category
    if (selectedCategory !== 'All Projects') {
      const lowerCat = selectedCategory.toLowerCase();
      result = result.filter((proj) => {
        // match category or tags or tags containing category words
        return (
          proj.category.toLowerCase().includes(lowerCat) ||
          proj.tags.some((t) => t.toLowerCase().includes(lowerCat)) ||
          (lowerCat === 'web design' && proj.category.toLowerCase() === 'e-commerce') ||
          (lowerCat === 'dashboard design' && proj.category.toLowerCase() === 'saas')
        );
      });
    }

    // Filter by Search Query
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (proj) =>
          proj.title.toLowerCase().includes(query) ||
          proj.summary.toLowerCase().includes(query) ||
          proj.tags.some((t) => t.toLowerCase().includes(query))
      );
    }

    // Sort
    if (sortBy === 'Newest') {
      // Hardcoded date comparisons since we have month/year format
      result.sort((a, b) => b.id.localeCompare(a.id));
    } else if (sortBy === 'Oldest') {
      result.sort((a, b) => a.id.localeCompare(b.id));
    } else if (sortBy === 'Most Popular') {
      result.sort((a, b) => b.popularity - a.popularity);
    }

    return result;
  }, [selectedCategory, searchQuery, sortBy]);

  // Reset page on filter/search change (React 18+ state adjustment during render)
  const [prevFilters, setPrevFilters] = useState({ selectedCategory, searchQuery, sortBy });
  if (prevFilters.selectedCategory !== selectedCategory || prevFilters.searchQuery !== searchQuery || prevFilters.sortBy !== sortBy) {
    setPrevFilters({ selectedCategory, searchQuery, sortBy });
    setCurrentPage(1);
  }

  // Pagination bounds
  const totalPages = Math.ceil(filteredAndSortedProjects.length / itemsPerPage) || 1;
  const paginatedProjects = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredAndSortedProjects.slice(start, start + itemsPerPage);
  }, [filteredAndSortedProjects, currentPage]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12 text-left">
      
      {/* Breadcrumbs */}
      <Breadcrumbs />

      {/* Header titles */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-blue-200/60 dark:border-blue-500/20 bg-blue-50/50 dark:bg-blue-950/30 text-blue-700 dark:text-sky-400 text-xs font-bold font-mono">
          <Sparkles className="w-3.5 h-3.5" /> Core Works
        </div>
        <h1 className="text-4xl font-display font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
          Suvo Dev&apos;s Design Portfolio
        </h1>
        <p className="text-sm sm:text-base text-slate-400 max-w-2xl">
          Dive deep into detailed UX case studies. Each project documents end-to-end methodologies, user personas, wireframe options, design system parameters, and live outcomes.
        </p>
      </div>

      {/* Filters, Search, and Sort Panel */}
      <div className="bg-white dark:bg-slate-900/60 border border-slate-150 dark:border-slate-850 p-6 rounded-2xl shadow-sm space-y-6">
        
        {/* Row 1: Search & Sort */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Search box */}
          <div className="md:col-span-8 relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects by name, technologies, or keywords..."
              className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-800 dark:text-slate-100 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 dark:focus:ring-sky-400 transition-all"
            />
          </div>

          {/* Sort dropdown */}
          <div className="md:col-span-4 flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-slate-400 shrink-0" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-700 dark:text-slate-200 text-sm focus:outline-none transition-all cursor-pointer"
            >
              <option value="Newest">Sort: Newest First</option>
              <option value="Oldest">Sort: Oldest First</option>
              <option value="Most Popular">Sort: Most Popular</option>
            </select>
          </div>
        </div>

        {/* Row 2: Category Filter Pills */}
        <div className="border-t border-slate-100 dark:border-slate-800/80 pt-4">
          <span className="block text-xs font-bold font-mono text-slate-400 uppercase tracking-widest mb-3">
            Filter by Category
          </span>
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-600/15'
                      : 'border-slate-150 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

      </div>

      {/* Results Count */}
      <div className="text-xs text-slate-400 font-mono tracking-wide uppercase">
        Showing {filteredAndSortedProjects.length} case study matches
      </div>

      {/* Project Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {paginatedProjects.map((proj) => (
          <div
            key={proj.id}
            className="group flex flex-col bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-850 rounded-2xl overflow-hidden hover:border-slate-250 dark:hover:border-slate-750 hover:shadow-xl transition-all duration-300 text-left"
          >
            {/* Thumbnail */}
            <div className="relative h-60 sm:h-64 overflow-hidden bg-slate-50 dark:bg-slate-950 border-b border-slate-100 dark:border-slate-800">
              <img
                src={proj.thumbnail}
                alt={proj.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4 px-2.5 py-1 rounded bg-slate-950/85 backdrop-blur-md text-slate-100 text-[9px] font-bold font-mono tracking-wide border border-slate-800">
                {proj.category.toUpperCase()}
              </div>
              <div className="absolute bottom-4 right-4 px-2.5 py-1.5 rounded-lg bg-blue-600 text-white text-[10px] font-bold shadow-md">
                {proj.metrics[0].value} {proj.metrics[0].label}
              </div>
            </div>

            {/* Body */}
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-3 text-xs text-slate-400 font-mono">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {proj.completionDate}
                  </span>
                  <span>&bull;</span>
                  <span>{proj.duration}</span>
                </div>
                <h3 className="text-lg font-bold tracking-tight text-slate-800 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors">
                  {proj.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                  {proj.summary}
                </p>
              </div>

              {/* Technologies / Footer */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1">
                  {proj.tags.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[9px] text-slate-500 dark:text-slate-400 font-mono"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/portfolio/${proj.id}`}
                  className="inline-flex items-center text-xs font-bold text-blue-600 dark:text-sky-400 hover:gap-1.5 transition-all"
                >
                  See Case Study <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredAndSortedProjects.length === 0 && (
        <div className="py-20 border border-slate-200 dark:border-slate-800 rounded-2xl text-center text-slate-400">
          <Search className="w-12 h-12 mx-auto text-slate-300 dark:text-slate-700 mb-3" />
          <h3 className="text-base font-bold">No projects match your current filters</h3>
          <p className="text-xs mt-1">Try resetting your search parameter or clicking &quot;All Projects&quot;.</p>
          <button
            onClick={() => {
              setSelectedCategory('All Projects');
              setSearchQuery('');
              setSortBy('Newest');
            }}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg text-xs font-semibold shadow hover:bg-blue-500 cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-6">
          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
          >
            Previous
          </button>
          {[...Array(totalPages)].map((_, idx) => {
            const pageNum = idx + 1;
            const isCurrent = currentPage === pageNum;
            return (
              <button
                key={pageNum}
                onClick={() => setCurrentPage(pageNum)}
                className={`w-9 h-9 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isCurrent
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/10'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-850'
                }`}
              >
                {pageNum}
              </button>
            );
          })}
          <button
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
          >
            Next
          </button>
        </div>
      )}

    </div>
  );
}
