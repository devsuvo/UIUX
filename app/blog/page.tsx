'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { blogPosts } from '@/lib/data';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Search, Calendar, Clock, BookOpen, ArrowRight, Tag, Sparkles } from 'lucide-react';

const blogCategories = [
  'All Articles',
  'UI Design',
  'UX Design',
  'Design Systems',
  'Figma Tips',
  'Accessibility',
  'Web Design',
  'Career Advice'
];

export default function BlogListingPage() {
  const [selectedCategory, setSelectedCategory] = useState('All Articles');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  // Derive unique tags from blog posts
  const allTags = useMemo(() => {
    const tagsSet = new Set<string>();
    blogPosts.forEach((post) => {
      post.tags.forEach((t) => tagsSet.add(t));
    });
    return Array.from(tagsSet);
  }, []);

  // Filter blog posts
  const filteredPosts = useMemo(() => {
    let result = [...blogPosts];

    // Category Filter
    if (selectedCategory !== 'All Articles') {
      const lowerCat = selectedCategory.toLowerCase();
      result = result.filter(
        (post) =>
          post.category.toLowerCase() === lowerCat ||
          post.tags.some((t) => t.toLowerCase() === lowerCat)
      );
    }

    // Tag Filter
    if (selectedTag) {
      result = result.filter((post) => post.tags.includes(selectedTag));
    }

    // Search Query Filter
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (post) =>
          post.title.toLowerCase().includes(q) ||
          post.summary.toLowerCase().includes(q) ||
          post.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    return result;
  }, [selectedCategory, selectedTag, searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12 text-left">
      
      {/* Breadcrumbs */}
      <Breadcrumbs />

      {/* Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-blue-200/60 dark:border-blue-500/20 bg-blue-50/50 dark:bg-blue-950/30 text-blue-700 dark:text-sky-400 text-xs font-bold font-mono">
          <BookOpen className="w-3.5 h-3.5" /> Designer Diary
        </div>
        <h1 className="text-4xl font-display font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
          UX Design Insights &amp; Figma Tips
        </h1>
        <p className="text-sm sm:text-base text-slate-400 max-w-2xl">
          Weekly thoughts on design systems, web accessibility (WCAG), auto-layout structures, startup scaling models, and the evolution of glassmorphic aesthetics.
        </p>
      </div>

      {/* Grid Layout: Left Posts, Right Filters/Widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Side: Post List */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Active filter warnings */}
          {(selectedTag || searchQuery || selectedCategory !== 'All Articles') && (
            <div className="flex flex-wrap items-center gap-2 p-3 bg-slate-50 dark:bg-slate-900/30 rounded-xl border border-slate-150 dark:border-slate-850 text-xs text-slate-400">
              <span>Active Filters:</span>
              {selectedCategory !== 'All Articles' && (
                <span className="px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-sky-400 font-semibold">
                  Category: {selectedCategory}
                </span>
              )}
              {selectedTag && (
                <span className="px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 font-semibold">
                  Tag: #{selectedTag}
                </span>
              )}
              {searchQuery && (
                <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-200">
                  Search: &quot;{searchQuery}&quot;
                </span>
              )}
              <button
                onClick={() => {
                  setSelectedCategory('All Articles');
                  setSelectedTag(null);
                  setSearchQuery('');
                }}
                className="text-blue-600 dark:text-sky-400 underline ml-auto cursor-pointer font-bold"
              >
                Clear All
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 gap-6">
            {filteredPosts.map((post) => (
              <div
                key={post.id}
                className="p-6 rounded-2xl border border-slate-150 dark:border-slate-850 bg-white dark:bg-slate-900/20 shadow-sm flex flex-col md:flex-row gap-6 hover:border-slate-200 dark:hover:border-slate-800 transition-all text-left group"
              >
                {/* Image Placeholder representation */}
                <div className="md:w-1/3 bg-slate-100 dark:bg-slate-950 relative h-48 md:h-auto min-h-[160px] rounded-xl overflow-hidden border border-slate-100 dark:border-slate-850">
                  <img
                    src={`https://picsum.photos/seed/${post.id}/400/400`}
                    alt={post.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                  />
                  <div className="absolute top-3 left-3 px-2 py-0.5 rounded bg-slate-950/80 backdrop-blur-md text-slate-100 text-[9px] font-mono border border-slate-800 uppercase tracking-wide">
                    {post.category}
                  </div>
                </div>

                {/* Text Context */}
                <div className="flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3 text-[10px] text-slate-400 font-mono">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {post.date}
                      </span>
                      <span>&bull;</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {post.readTime}
                      </span>
                    </div>

                    <h2 className="text-lg sm:text-xl font-bold tracking-tight text-slate-800 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors">
                      {post.title}
                    </h2>

                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed line-clamp-2">
                      {post.summary}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800/40 flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {post.tags.slice(0, 2).map((t) => (
                        <span key={t} className="text-[10px] text-slate-400 font-mono">
                          #{t}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={`/blog/${post.id}`}
                      className="inline-flex items-center text-xs font-bold text-blue-600 dark:text-sky-400 hover:gap-1.5 transition-all"
                    >
                      Read Full Article <ArrowRight className="w-3.5 h-3.5 ml-1" />
                    </Link>
                  </div>
                </div>

              </div>
            ))}

            {/* Empty list */}
            {filteredPosts.length === 0 && (
              <div className="py-20 border border-slate-200 dark:border-slate-800 rounded-2xl text-center text-slate-400">
                <BookOpen className="w-10 h-10 mx-auto text-slate-300 dark:text-slate-700 mb-3" />
                <h3 className="text-base font-bold">No articles match your parameters</h3>
                <p className="text-xs mt-1">Try clearing filters or search queries.</p>
              </div>
            )}
          </div>

        </div>

        {/* Right Side: Filters Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Search box */}
          <div className="p-5 rounded-2xl border border-slate-150 dark:border-slate-850 bg-white dark:bg-slate-900/20 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider font-mono text-slate-400">Search Articles</h3>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Type keyword..."
                className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-800 dark:text-slate-100 placeholder-slate-400"
              />
            </div>
          </div>

          {/* Categories list */}
          <div className="p-5 rounded-2xl border border-slate-150 dark:border-slate-850 bg-white dark:bg-slate-900/20 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider font-mono text-slate-400">Categories</h3>
            <div className="flex flex-col gap-1 text-xs">
              {blogCategories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setSelectedTag(null);
                    }}
                    className={`w-full py-2 px-3 rounded-lg text-left transition-all flex items-center justify-between cursor-pointer ${
                      isActive
                        ? 'bg-blue-600 text-white font-bold'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-850'
                    }`}
                  >
                    <span>{cat}</span>
                    <ArrowRight className="w-3 h-3 opacity-40" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Popular tags */}
          <div className="p-5 rounded-2xl border border-slate-150 dark:border-slate-850 bg-white dark:bg-slate-900/20 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider font-mono text-slate-400">Popular Tags</h3>
            <div className="flex flex-wrap gap-1.5">
              {allTags.map((tag) => {
                const isActive = selectedTag === tag;
                return (
                  <button
                    key={tag}
                    onClick={() => setSelectedTag(isActive ? null : tag)}
                    className={`px-2.5 py-1 rounded text-[10px] font-mono border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-amber-500 border-amber-500 text-white font-bold'
                        : 'border-slate-150 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:border-slate-300'
                    }`}
                  >
                    #{tag}
                  </button>
                );
              })}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
