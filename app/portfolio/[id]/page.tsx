'use client';

import React, { use } from 'react';
import Link from 'next/link';
import { projects } from '@/lib/data';
import Breadcrumbs from '@/components/Breadcrumbs';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Clock,
  Calendar,
  Layers,
  Sparkles,
  Award,
  Users,
  Eye,
  CheckCircle,
  HelpCircle,
  ShieldCheck,
  TrendingUp,
  Star,
  Quote,
  Smile,
  Meh,
  Frown
} from 'lucide-react';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ProjectDetailsPage({ params }: PageProps) {
  const { id } = use(params);

  // Find current project
  const projectIndex = projects.findIndex((p) => p.id === id);
  const project = projects[projectIndex];

  if (!project) {
    return (
      <div className="max-w-2xl mx-auto py-24 text-center px-4">
        <h2 className="text-2xl font-extrabold text-slate-800 dark:text-slate-100">Project Not Found</h2>
        <p className="text-slate-500 mt-2">The case study you are trying to view does not exist or has been archived.</p>
        <Link
          href="/portfolio"
          className="mt-6 inline-flex items-center gap-1.5 px-5 py-2.5 bg-blue-600 text-white rounded-xl text-xs font-semibold shadow hover:bg-blue-500 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Portfolio
        </Link>
      </div>
    );
  }

  // Next Project navigation
  const nextProject = projects[(projectIndex + 1) % projects.length];

  // Related projects: Projects with overlapping tags, excluding current
  const relatedProjects = projects
    .filter((p) => p.id !== project.id)
    .slice(0, 2);

  // Map feelings to emojis
  const feelingMap = {
    happy: <Smile className="w-5 h-5 text-emerald-500 shrink-0" />,
    neutral: <Meh className="w-5 h-5 text-amber-500 shrink-0" />,
    frustrated: <Frown className="w-5 h-5 text-rose-500 shrink-0" />
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16 text-left">
      
      {/* Top Bar with Breadcrumbs & Back Nav */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-850 pb-4">
        <Breadcrumbs
          customSegments={[
            { label: 'Portfolio', href: '/portfolio' },
            { label: project.title },
          ]}
        />
        <Link
          href="/portfolio"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-blue-600 dark:hover:text-sky-400 font-mono transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Return to Portfolio
        </Link>
      </div>

      {/* 1. HERO BANNER */}
      <section className="relative rounded-3xl overflow-hidden border border-slate-150 dark:border-slate-800 bg-slate-900 text-slate-100 p-8 sm:p-12 md:p-16 flex flex-col justify-between gap-8 shadow-xl">
        <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-xs z-10" />
        <img
          src={project.thumbnail}
          alt={project.title}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover z-0 opacity-40 blur-xs"
        />

        {/* Hero Content */}
        <div className="relative z-20 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-blue-500/30 bg-blue-600/10 text-sky-400 text-xs font-bold font-mono uppercase tracking-wide">
            {project.category} CASE STUDY
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold tracking-tight leading-none">
            {project.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {project.summary}
          </p>
        </div>

        {/* Statistics Widgets */}
        <div className="relative z-20 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-750">
          {project.metrics.map((m, idx) => (
            <div key={idx} className="bg-slate-950/60 backdrop-blur-md rounded-xl p-4 border border-slate-800 text-left">
              <span className="block text-2xl font-extrabold text-sky-400 font-display">
                {m.value}
              </span>
              <span className="text-xs text-slate-400 font-mono block mt-1">
                {m.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 2. OVERVIEW METADATA ROWS */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6 rounded-2xl border border-slate-150 dark:border-slate-850 bg-white dark:bg-slate-900/20 shadow-sm">
        <div>
          <span className="block text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">CLIENT</span>
          <span className="text-sm font-bold text-slate-800 dark:text-slate-200 block mt-1">{project.client}</span>
        </div>
        <div>
          <span className="block text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">MY ROLE</span>
          <span className="text-sm font-bold text-slate-800 dark:text-slate-200 block mt-1">{project.role}</span>
        </div>
        <div>
          <span className="block text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">TIMELINE</span>
          <span className="text-sm font-bold text-slate-800 dark:text-slate-200 block mt-1">{project.duration}</span>
        </div>
        <div>
          <span className="block text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">RELEASE DATE</span>
          <span className="text-sm font-bold text-slate-800 dark:text-slate-200 block mt-1">{project.completionDate}</span>
        </div>
      </section>

      {/* 3. PROBLEM & SOLUTION STATEMENT */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="p-6 rounded-2xl border border-rose-100 dark:border-rose-950/30 bg-rose-50/10 dark:bg-rose-950/5 space-y-3">
          <div className="w-8 h-8 rounded-lg bg-rose-100 dark:bg-rose-950 text-rose-600 dark:text-rose-400 flex items-center justify-center font-bold">
            <HelpCircle className="w-4 h-4" />
          </div>
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">The Problem</h3>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            {project.problem}
          </p>
        </div>

        <div className="p-6 rounded-2xl border border-emerald-100 dark:border-emerald-950/30 bg-emerald-50/10 dark:bg-emerald-950/5 space-y-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">The Solution</h3>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            {project.solution}
          </p>
        </div>
      </section>

      {/* 4. RESEARCH PROCESS & INSIGHTS */}
      <section className="space-y-6">
        <div className="space-y-2">
          <span className="text-xs font-bold text-blue-600 dark:text-sky-400 font-mono uppercase tracking-widest">STEP 1</span>
          <h2 className="text-2xl font-display font-extrabold text-slate-900 dark:text-slate-50">UX Research Process</h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 p-5 rounded-2xl border border-slate-150 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-900/20 space-y-2">
            <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">Methodology</h4>
            <p className="text-xs text-slate-400 leading-relaxed">{project.research.methodology}</p>
          </div>
          <div className="lg:col-span-8 space-y-3">
            <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">Key User Findings:</h4>
            <div className="space-y-2">
              {project.research.insights.map((ins, idx) => (
                <div key={idx} className="p-3 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-850 rounded-xl flex items-start gap-2 text-xs">
                  <CheckCircle className="w-4.5 h-4.5 text-blue-600 dark:text-sky-400 shrink-0 mt-0.5" />
                  <span className="text-slate-500 dark:text-slate-400 leading-relaxed">{ins}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. USER PERSONAS SECTION */}
      <section className="space-y-6">
        <div className="space-y-2">
          <span className="text-xs font-bold text-blue-600 dark:text-sky-400 font-mono uppercase tracking-widest">STEP 2</span>
          <h2 className="text-2xl font-display font-extrabold text-slate-900 dark:text-slate-50">Target User Personas</h2>
        </div>
        <div className="space-y-6">
          {project.personas.map((per, idx) => (
            <div key={idx} className="p-6 rounded-2xl border border-slate-150 dark:border-slate-850 bg-white dark:bg-slate-900/20 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              {/* Profile Block */}
              <div className="md:col-span-3 flex flex-col items-center text-center space-y-2 border-r border-slate-100 dark:border-slate-850 pr-4">
                <img
                  src={per.avatar}
                  alt={per.name}
                  referrerPolicy="no-referrer"
                  className="w-20 h-20 rounded-full object-cover shadow border border-slate-200 dark:border-slate-800"
                />
                <div>
                  <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">{per.name}</h4>
                  <span className="text-[10px] text-slate-400 font-mono">{per.role}</span>
                </div>
              </div>
              {/* Goals & Frustrations */}
              <div className="md:col-span-9 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <span className="text-xs font-bold text-emerald-500 font-mono">GOALS</span>
                  <ul className="space-y-1 text-xs text-slate-500 dark:text-slate-400 list-disc list-inside">
                    {per.goals.map((g, i) => <li key={i}>{g}</li>)}
                  </ul>
                </div>
                <div className="space-y-2">
                  <span className="text-xs font-bold text-rose-500 font-mono">PAIN POINTS</span>
                  <ul className="space-y-1 text-xs text-slate-500 dark:text-slate-400 list-disc list-inside">
                    {per.painPoints.map((p, i) => <li key={i}>{p}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. USER JOURNEY TIMELINE */}
      <section className="space-y-6">
        <div className="space-y-2">
          <span className="text-xs font-bold text-blue-600 dark:text-sky-400 font-mono uppercase tracking-widest">STEP 3</span>
          <h2 className="text-2xl font-display font-extrabold text-slate-900 dark:text-slate-50">User Journey Maps</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {project.journey.map((jou, idx) => (
            <div key={idx} className="p-5 rounded-2xl border border-slate-150 dark:border-slate-850 bg-white dark:bg-slate-900/20 space-y-3 relative text-left">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-widest font-mono text-slate-400">STAGE {idx+1}: {jou.stage}</span>
                {feelingMap[jou.feeling]}
              </div>
              <div className="space-y-2 text-xs">
                <div>
                  <span className="block font-bold text-slate-800 dark:text-slate-200">Action:</span>
                  <p className="text-slate-400">{jou.actions}</p>
                </div>
                <div>
                  <span className="block font-bold text-slate-800 dark:text-slate-200">Internal Thought:</span>
                  <p className="text-slate-400 leading-relaxed italic">&quot;{jou.thoughts}&quot;</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. WIREFRAMES SECTION */}
      <section className="space-y-6">
        <div className="space-y-2">
          <span className="text-xs font-bold text-blue-600 dark:text-sky-400 font-mono uppercase tracking-widest">STEP 4</span>
          <h2 className="text-2xl font-display font-extrabold text-slate-900 dark:text-slate-50">Wireframes &amp; Layout Scaffolds</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {project.wireframes.map((wf, idx) => (
            <div key={idx} className="p-6 rounded-2xl border border-slate-150 dark:border-slate-850 bg-slate-50/40 dark:bg-slate-900/10 space-y-2">
              <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">{wf.title}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">{wf.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 8. DESIGN SYSTEM */}
      <section className="space-y-6">
        <div className="space-y-2">
          <span className="text-xs font-bold text-blue-600 dark:text-sky-400 font-mono uppercase tracking-widest">STEP 5</span>
          <h2 className="text-2xl font-display font-extrabold text-slate-900 dark:text-slate-50">Atomic Design Tokens</h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6 rounded-2xl border border-slate-150 dark:border-slate-850 bg-white dark:bg-slate-900/20">
          {/* Colors */}
          <div className="space-y-3">
            <span className="block text-xs font-bold font-mono text-slate-400 uppercase tracking-widest">Selected Color Palette</span>
            <div className="flex flex-col gap-2">
              {project.designSystem.colors.map((c, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg shadow-sm border border-slate-200 dark:border-slate-800" style={{ backgroundColor: c.hex }} />
                  <div className="text-xs">
                    <span className="font-bold text-slate-700 dark:text-slate-200 block">{c.name}</span>
                    <span className="font-mono text-slate-450 block">{c.hex}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Typography */}
          <div className="space-y-3">
            <span className="block text-xs font-bold font-mono text-slate-400 uppercase tracking-widest">Typography Definition</span>
            <div className="space-y-3">
              {project.designSystem.typography.map((t, idx) => (
                <div key={idx} className="text-xs">
                  <span className="font-extrabold font-display text-slate-700 dark:text-slate-200 text-sm block">{t.font}</span>
                  <span className="text-slate-400 leading-relaxed block mt-0.5">{t.usage}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. UI SCREENS GALLERY & RESPONSIVE SHOWCASE */}
      <section className="space-y-6">
        <div className="space-y-2">
          <span className="text-xs font-bold text-blue-600 dark:text-sky-400 font-mono uppercase tracking-widest">STEP 6</span>
          <h2 className="text-2xl font-display font-extrabold text-slate-900 dark:text-slate-50">High-Fidelity Screens &amp; Responsive Layout</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {project.screens.map((scr, idx) => (
            <div key={idx} className="group relative flex flex-col bg-white dark:bg-slate-900 rounded-2xl border border-slate-150 dark:border-slate-850 overflow-hidden text-left shadow">
              <div className="relative h-64 overflow-hidden border-b border-slate-100 dark:border-slate-800">
                <img
                  src={scr.image}
                  alt={scr.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                />
              </div>
              <div className="p-4 space-y-1">
                <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">{scr.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{scr.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 10. PROTOTYPE PREVIEW */}
      <section className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-900 text-slate-100 relative overflow-hidden text-left space-y-4">
        <div className="absolute top-0 right-0 w-40 h-40 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex items-center gap-2">
          <Eye className="w-5 h-5 text-sky-400" />
          <h3 className="text-lg font-bold font-display">Interactive Figma Prototype</h3>
        </div>
        <p className="text-xs text-slate-400 leading-relaxed max-w-xl">
          The interactive mockup contains gesture triggers, smart animated transitions, and scrolling layout sheets mapped to mimic real-world container systems. Click below to view the sandbox mockup inside your explorer frame.
        </p>
        <div className="pt-2">
          <a
            href="https://figma.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 rounded-lg text-white text-xs font-bold shadow-md inline-flex items-center gap-1.5 cursor-pointer"
          >
            Launch Interactive Prototype <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

      {/* 11. CHALLENGES & SOLUTIONS */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-8 border-t border-slate-150 dark:border-slate-900">
        <div className="space-y-2">
          <h3 className="text-lg font-bold text-slate-850 dark:text-slate-200 flex items-center gap-1.5">
            <span className="w-1.5 h-6 rounded-md bg-rose-500" /> Key Challenge Faced
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{project.challenges}</p>
        </div>
        <div className="space-y-2">
          <h3 className="text-lg font-bold text-slate-850 dark:text-slate-200 flex items-center gap-1.5">
            <span className="w-1.5 h-6 rounded-md bg-emerald-500" /> Engineering Implementation
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{project.solutions}</p>
        </div>
      </section>

      {/* 12. CLIENT FEEDBACK */}
      <section className="p-6 rounded-2xl border border-slate-150 dark:border-slate-800 bg-white dark:bg-slate-900/20 text-left flex flex-col md:flex-row items-center gap-6">
        <div className="p-3 bg-blue-50 dark:bg-blue-900/30 rounded-xl shrink-0">
          <Quote className="w-8 h-8 text-blue-600 dark:text-sky-400" />
        </div>
        <div className="space-y-3 flex-1">
          <p className="text-sm text-slate-500 dark:text-slate-300 italic leading-relaxed">
            &quot;{project.feedback.quote}&quot;
          </p>
          <div className="flex items-center gap-2">
            <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
              {project.feedback.author}
            </div>
            <span className="text-slate-300 dark:text-slate-700 font-mono text-xs">|</span>
            <span className="text-[10px] text-slate-400 font-mono font-bold">
              {project.feedback.role}, {project.feedback.company}
            </span>
          </div>
        </div>
      </section>

      {/* 13. RELATED PROJECTS */}
      <section className="space-y-8 pt-8 border-t border-slate-150 dark:border-slate-900">
        <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50">Related Case Studies</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {relatedProjects.map((p) => (
            <Link
              key={p.id}
              href={`/portfolio/${p.id}`}
              className="group flex flex-col bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-850 rounded-2xl overflow-hidden hover:border-slate-250 dark:hover:border-slate-750 hover:shadow-lg transition-all duration-300"
            >
              <div className="h-48 overflow-hidden bg-slate-100 relative">
                <img
                  src={p.thumbnail}
                  alt={p.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                />
              </div>
              <div className="p-5 space-y-2 text-left">
                <h4 className="text-base font-bold text-slate-850 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-all">
                  {p.title}
                </h4>
                <p className="text-xs text-slate-400 line-clamp-2">{p.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 14. NEXT PROJECT NAVIGATION BAR */}
      <section className="pt-8 border-t border-slate-150 dark:border-slate-900">
        <Link
          href={`/portfolio/${nextProject.id}`}
          className="group flex flex-col sm:flex-row sm:items-center justify-between p-6 rounded-2xl bg-slate-950 text-slate-100 border border-slate-850 hover:border-slate-700 transition-all"
        >
          <div className="text-left space-y-1">
            <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 font-mono">Next Case Study &rarr;</span>
            <h4 className="text-lg font-bold font-display group-hover:text-sky-400 transition-colors">
              {nextProject.title}
            </h4>
          </div>
          <div className="mt-4 sm:mt-0 flex items-center gap-1.5 text-xs font-mono font-bold text-sky-400 group-hover:translate-x-1.5 transition-transform shrink-0">
            Read Next Study <ArrowRight className="w-4 h-4" />
          </div>
        </Link>
      </section>

    </div>
  );
}
