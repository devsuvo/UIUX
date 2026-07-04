'use client';

import React from 'react';
import Link from 'next/link';
import { projects } from '@/lib/data';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Sparkles, ArrowRight, TrendingUp, Search, CheckSquare, ClipboardList, PenTool } from 'lucide-react';

export default function CaseStudiesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12 text-left">
      
      {/* Breadcrumbs */}
      <Breadcrumbs />

      {/* Header text */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-blue-200/60 dark:border-blue-500/20 bg-blue-50/50 dark:bg-blue-950/30 text-blue-700 dark:text-sky-400 text-xs font-bold font-mono">
          <TrendingUp className="w-3.5 h-3.5" /> UX Methodologies
        </div>
        <h1 className="text-4xl font-display font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
          UX Case Studies &amp; Product Audits
        </h1>
        <p className="text-sm sm:text-base text-slate-400 max-w-2xl">
          I don&apos;t just paint wireframes. I solve real human behavioral bottlenecks. These studies showcase how intensive user interviews, diagnostic audits, and customer validation loops map to business metrics.
        </p>
      </div>

      {/* Case studies list */}
      <div className="space-y-10">
        {projects.map((proj) => (
          <div
            key={proj.id}
            className="p-6 sm:p-8 rounded-3xl border border-slate-150 dark:border-slate-850 bg-white dark:bg-slate-900/20 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            {/* Left preview image */}
            <div className="lg:col-span-5 rounded-2xl overflow-hidden h-64 sm:h-72 border border-slate-100 dark:border-slate-800">
              <img
                src={proj.thumbnail}
                alt={proj.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-550"
              />
            </div>

            {/* Right details content */}
            <div className="lg:col-span-7 space-y-4 text-left">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-1 rounded bg-blue-100 dark:bg-blue-600/20 text-blue-700 dark:text-sky-400 text-[9px] font-bold font-mono uppercase">
                  {proj.category}
                </span>
                <span className="text-[10px] text-slate-400 font-mono">Completed: {proj.completionDate}</span>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 font-display">
                {proj.title}
              </h2>

              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                {proj.summary}
              </p>

              {/* Case study stages overview mini grids */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 text-xs">
                  <span className="block font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1">
                    <Search className="w-3.5 h-3.5 text-blue-600" /> Research
                  </span>
                  <span className="text-[10px] text-slate-400 mt-0.5 block line-clamp-1">User interviews, Auditing</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 text-xs">
                  <span className="block font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1">
                    <PenTool className="w-3.5 h-3.5 text-blue-600" /> Wireframes
                  </span>
                  <span className="text-[10px] text-slate-400 mt-0.5 block line-clamp-1">Atomic Token Systems</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 text-xs">
                  <span className="block font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5 text-emerald-500" /> Metrics
                  </span>
                  <span className="text-[10px] text-emerald-500 font-bold mt-0.5 block">{proj.metrics[0].value} {proj.metrics[0].label}</span>
                </div>
              </div>

              {/* Read button */}
              <div className="pt-4 flex items-center justify-between border-t border-slate-100 dark:border-slate-850/60">
                <span className="text-[11px] font-mono text-slate-400">Deliverables: {proj.tags.slice(0, 3).join(', ')}</span>
                <Link
                  href={`/portfolio/${proj.id}`}
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold shadow-md hover:shadow-lg hover:shadow-blue-500/15 flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  Analyze Case Study <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
