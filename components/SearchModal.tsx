'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useApp } from './ThemeProvider';
import { projects, services, blogPosts } from '@/lib/data';
import { Search, X, Briefcase, Settings, BookOpen, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function SearchModal() {
  const { searchOpen, setSearchOpen } = useApp();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      inputRef.current?.focus();
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      if (query !== '') {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setQuery('');
      }
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [searchOpen, query]);

  if (!searchOpen) return null;

  // Filter lists based on query
  const lowerQuery = query.toLowerCase();

  const filteredProjects = query
    ? projects.filter(
        (p) =>
          p.title.toLowerCase().includes(lowerQuery) ||
          p.category.toLowerCase().includes(lowerQuery) ||
          p.tags.some((t) => t.toLowerCase().includes(lowerQuery))
      )
    : projects.slice(0, 3); // show featured if empty

  const filteredServices = query
    ? services.filter(
        (s) =>
          s.title.toLowerCase().includes(lowerQuery) ||
          s.description.toLowerCase().includes(lowerQuery)
      )
    : services.slice(0, 3);

  const filteredBlogs = query
    ? blogPosts.filter(
        (b) =>
          b.title.toLowerCase().includes(lowerQuery) ||
          b.category.toLowerCase().includes(lowerQuery) ||
          b.tags.some((t) => t.toLowerCase().includes(lowerQuery))
      )
    : blogPosts.slice(0, 3);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity duration-300"
        onClick={() => setSearchOpen(false)}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[75vh] animate-in fade-in zoom-in-95 duration-200">
        {/* Header Search Field */}
        <div className="flex items-center px-4 py-4 border-b border-slate-200 dark:border-slate-800">
          <Search className="w-5 h-5 text-slate-400 mr-3" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, services, design articles..."
            className="flex-1 bg-transparent border-0 outline-none ring-0 text-slate-800 dark:text-slate-100 placeholder-slate-400 text-base"
          />
          <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-400 mr-2 font-mono">
            ESC
          </kbd>
          <button
            onClick={() => setSearchOpen(false)}
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results Stream */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {/* Query state */}
          {query && (
            <div className="text-xs text-slate-400 font-mono tracking-wider uppercase mb-2">
              Results for &quot;{query}&quot;
            </div>
          )}

          {/* Projects Results */}
          {filteredProjects.length > 0 && (
            <div>
              <div className="flex items-center text-xs text-blue-600 dark:text-sky-400 font-bold uppercase tracking-wider mb-2">
                <Briefcase className="w-3.5 h-3.5 mr-1.5" />
                Projects &amp; Case Studies ({filteredProjects.length})
              </div>
              <div className="space-y-2">
                {filteredProjects.map((p) => (
                  <Link
                    key={p.id}
                    href={`/portfolio/${p.id}`}
                    onClick={() => setSearchOpen(false)}
                    className="group flex items-center justify-between p-3 rounded-xl border border-transparent hover:border-slate-200 dark:hover:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all"
                  >
                    <div>
                      <div className="text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors">
                        {p.title}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {p.category} &bull; {p.duration} &bull; {p.completionDate}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Services Results */}
          {filteredServices.length > 0 && (
            <div>
              <div className="flex items-center text-xs text-blue-600 dark:text-sky-400 font-bold uppercase tracking-wider mb-2">
                <Settings className="w-3.5 h-3.5 mr-1.5" />
                Services ({filteredServices.length})
              </div>
              <div className="space-y-2">
                {filteredServices.map((s) => (
                  <Link
                    key={s.id}
                    href={`/services#${s.id}`}
                    onClick={() => setSearchOpen(false)}
                    className="group flex items-center justify-between p-3 rounded-xl border border-transparent hover:border-slate-200 dark:hover:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all"
                  >
                    <div>
                      <div className="text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors">
                        {s.title}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                        {s.description}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Blog Articles Results */}
          {filteredBlogs.length > 0 && (
            <div>
              <div className="flex items-center text-xs text-blue-600 dark:text-sky-400 font-bold uppercase tracking-wider mb-2">
                <BookOpen className="w-3.5 h-3.5 mr-1.5" />
                Articles &amp; Insights ({filteredBlogs.length})
              </div>
              <div className="space-y-2">
                {filteredBlogs.map((b) => (
                  <Link
                    key={b.id}
                    href={`/blog/${b.id}`}
                    onClick={() => setSearchOpen(false)}
                    className="group flex items-center justify-between p-3 rounded-xl border border-transparent hover:border-slate-200 dark:hover:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all"
                  >
                    <div>
                      <div className="text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors">
                        {b.title}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {b.category} &bull; {b.readTime} &bull; {b.date}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* No Results Found */}
          {filteredProjects.length === 0 && filteredServices.length === 0 && filteredBlogs.length === 0 && (
            <div className="py-12 text-center text-slate-500 dark:text-slate-400">
              <Search className="w-10 h-10 mx-auto text-slate-300 dark:text-slate-700 mb-3" />
              <div className="text-base font-semibold">No results match your query</div>
              <div className="text-sm mt-1">Try searching for keywords like &quot;SaaS&quot;, &quot;Figma&quot;, or &quot;Research&quot;.</div>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="px-4 py-3 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-800 flex justify-between text-xs text-slate-400 font-mono">
          <span>Search matches title, description, or categories</span>
          <span className="hidden sm:inline">Press Esc to close</span>
        </div>
      </div>
    </div>
  );
}
