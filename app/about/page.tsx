'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { timelineData, funFacts } from '@/lib/data';
import Breadcrumbs from '@/components/Breadcrumbs';
import {
  Download,
  Briefcase,
  GraduationCap,
  Award,
  CheckCircle,
  Clock,
  Users,
  Compass,
  ArrowRight,
  Sparkles,
  Zap,
  Cpu
} from 'lucide-react';

const skills = [
  { category: 'Design Specializations', list: ['UI Design', 'UX Design', 'User Research', 'Wireframing', 'Prototyping', 'Design Systems', 'Mobile App Design', 'SaaS Dashboard Design', 'Website Redesign'] },
  { category: 'Core Designing Tools', list: ['Figma', 'Adobe XD', 'Photoshop', 'Illustrator', 'Notion', 'Miro', 'Jira'] },
  { category: 'Frontend Technology', list: ['HTML', 'CSS', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS', 'WordPress'] }
];

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16">
      
      {/* Breadcrumbs */}
      <Breadcrumbs />

      {/* 1. INTRO / BIO SECTION */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Profile Image Column */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-full max-w-sm rounded-3xl overflow-hidden p-3 bg-gradient-to-br from-blue-600/20 to-sky-400/20 border border-slate-200 dark:border-slate-800 shadow-xl">
            <div className="relative h-[400px] rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-900">
              <img
                src="https://picsum.photos/seed/suvo-bio/600/800"
                alt="Suvo Dev Biography"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
              />
              <div className="absolute top-4 right-4 px-3 py-1 bg-blue-600 text-white rounded-full text-[10px] font-bold font-mono tracking-wider">
                6+ YEARS PRO
              </div>
            </div>
          </div>
        </div>

        {/* Text biography column */}
        <div className="lg:col-span-7 space-y-6 text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-blue-200/60 dark:border-blue-500/20 bg-blue-50/50 dark:bg-blue-950/30 text-blue-700 dark:text-sky-400 text-xs font-bold font-mono">
            <Users className="w-3.5 h-3.5" /> About Suvo Dev
          </div>
          <h1 className="text-4xl font-display font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
            UI/UX Designer who thinks like an architect and builds like a developer.
          </h1>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
            I am a senior UI/UX designer based out of New York, USA. My professional journey began in the trenches of frontend engineering, giving me a rare perspective on how layouts actually compile. This allows me to collaborate flawlessly with development squads and design systems that are incredibly rapid to construct.
          </p>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
            My core mission is simple: **to design intuitive systems that eliminate cognitive anxiety**. I focus on establishing pixel-perfect visual tokens, rigorous customer testing models, and high-contrast color balances so that your software feels organic, simple, and satisfying to use.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-center font-semibold text-sm shadow-lg shadow-blue-500/10 transition-all cursor-pointer"
            >
              Start a Project
            </Link>
            <Link
              href="/resume"
              className="w-full sm:w-auto px-6 py-3 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 text-center rounded-xl font-semibold text-sm flex items-center justify-center gap-1.5"
            >
              <Download className="w-4 h-4" /> Download CV / Resume
            </Link>
          </div>
        </div>

      </section>

      {/* 2. STATS SECTION */}
      <section className="py-8 border-y border-slate-150 dark:border-slate-900 grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          { label: 'Completed Projects', value: '75+', sub: 'SaaS, Apps & Web' },
          { label: 'Happy Clients', value: '45+', sub: 'Globally Distributed' },
          { label: 'Years Experience', value: '6+', sub: 'Visual & Research' },
          { label: 'Dedicated Figma Hours', value: '8,400+', sub: 'Autolayout Driven' },
        ].map((stat, idx) => (
          <div key={idx} className="text-center p-4">
            <span className="block text-3xl sm:text-4xl font-extrabold text-blue-600 dark:text-sky-400 font-display">
              {stat.value}
            </span>
            <span className="block text-sm font-bold text-slate-800 dark:text-slate-200 mt-1">
              {stat.label}
            </span>
            <span className="text-xs text-slate-400 block mt-0.5 font-mono">{stat.sub}</span>
          </div>
        ))}
      </section>

      {/* 3. TIMELINE SECTION */}
      <section className="space-y-12">
        <div className="max-w-2xl text-left space-y-2">
          <div className="text-xs font-bold text-blue-600 dark:text-sky-400 font-mono uppercase tracking-widest">
            History
          </div>
          <h2 className="text-3xl font-display font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
            My Professional Career Journey
          </h2>
        </div>

        <div className="relative border-l border-slate-200 dark:border-slate-850 ml-4 md:ml-6 space-y-8 pb-4">
          {timelineData.map((item) => {
            const isEdu = item.type === 'education' || item.type === 'certification';
            const isAward = item.type === 'award';
            return (
              <div key={item.id} className="relative pl-8 sm:pl-10 text-left group">
                
                {/* Timeline circle indicator */}
                <div className={`absolute -left-3.5 top-1 w-7 h-7 rounded-full flex items-center justify-center border-4 border-slate-50 dark:border-slate-950 ${
                  isAward ? 'bg-amber-500 text-white' : isEdu ? 'bg-sky-400 text-slate-900' : 'bg-blue-600 text-white'
                }`}>
                  {isAward ? (
                    <Award className="w-3 h-3" />
                  ) : isEdu ? (
                    <GraduationCap className="w-3 h-3" />
                  ) : (
                    <Briefcase className="w-3 h-3" />
                  )}
                </div>

                {/* Card Block */}
                <div className="p-5 rounded-2xl border border-slate-150 dark:border-slate-850 bg-white/50 dark:bg-slate-900/40 hover:border-slate-200 dark:hover:border-slate-800 transition-all shadow-sm">
                  <span className="text-xs font-mono font-bold text-blue-600 dark:text-sky-400">
                    {item.year}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors">
                    {item.title}
                  </h3>
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-0.5">
                    {item.organization}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>

              </div>
            );
          })}
        </div>
      </section>

      {/* 4. SKILLS & TOOLS SECTION */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 py-12 border-t border-slate-150 dark:border-slate-900">
        
        {/* Left Side: Skills Block */}
        <div className="lg:col-span-7 space-y-8 text-left">
          <div className="space-y-2">
            <div className="text-xs font-bold text-blue-600 dark:text-sky-400 font-mono uppercase tracking-widest">
              Proficiencies
            </div>
            <h2 className="text-3xl font-display font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
              Skills &amp; Technology Stack
            </h2>
            <p className="text-sm text-slate-400">
              My capabilities bridge both creative art and engineering syntax to ensure efficient, clean visual execution.
            </p>
          </div>

          <div className="space-y-6">
            {skills.map((skillGroup, idx) => (
              <div key={idx} className="space-y-3">
                <h3 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-wider">
                  {skillGroup.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.list.map((skill) => (
                    <span
                      key={skill}
                      className="px-3.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 text-xs font-medium text-slate-700 dark:text-slate-300 hover:border-blue-600 dark:hover:border-sky-400 hover:scale-103 transition-all flex items-center gap-1.5"
                    >
                      <CheckCircle className="w-3.5 h-3.5 text-blue-600 dark:text-sky-400 shrink-0" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Tools Focus card */}
        <div className="lg:col-span-5 bg-gradient-to-tr from-slate-900 to-slate-950 text-slate-100 rounded-2xl p-6 border border-slate-800 flex flex-col justify-between text-left relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="space-y-4">
            <div className="p-2 w-10 h-10 rounded-xl bg-blue-600/20 text-sky-400 flex items-center justify-center">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold font-display">Daily Tool Belt</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              For rapid workflows and seamless team collaborations, I depend on industrial-grade modern products to map, document, and model UX structures.
            </p>
            <div className="grid grid-cols-2 gap-3 pt-2 font-mono text-xs text-slate-300">
              <div className="p-2.5 rounded-lg bg-slate-850 border border-slate-800 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-orange-400" /> Figma Pro
              </div>
              <div className="p-2.5 rounded-lg bg-slate-850 border border-slate-800 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-400" /> Miro Boards
              </div>
              <div className="p-2.5 rounded-lg bg-slate-850 border border-slate-800 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-slate-400" /> Notion Wiki
              </div>
              <div className="p-2.5 rounded-lg bg-slate-850 border border-slate-800 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-500" /> Jira Software
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-800/80 mt-6 flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 font-mono">100% Tokenized Systems</span>
            <span className="text-xs font-bold text-sky-400 flex items-center gap-1">Figma Ready <Zap className="w-3.5 h-3.5" /></span>
          </div>
        </div>

      </section>

      {/* 5. FUN FACTS SECTION */}
      <section className="py-12 border-t border-slate-150 dark:border-slate-900 text-left space-y-8">
        <div className="space-y-2">
          <div className="text-xs font-bold text-blue-600 dark:text-sky-400 font-mono uppercase tracking-widest">
            Beyond Pixels
          </div>
          <h2 className="text-3xl font-display font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
            Fun Facts &amp; Personal Interests
          </h2>
          <p className="text-sm text-slate-400">
            When I am not aligning Auto Layout boundaries inside Figma, here is what is happening in my world:
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {funFacts.map((fact, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl border border-slate-150 dark:border-slate-850 bg-white dark:bg-slate-900 hover:scale-103 transition-transform flex flex-col items-center justify-center text-center space-y-2"
            >
              <span className="text-2xl select-none" role="img" aria-label={fact.label}>{fact.emoji}</span>
              <div>
                <span className="block text-xs text-slate-400 font-mono leading-none">{fact.label}</span>
                <span className="block text-sm font-extrabold text-slate-800 dark:text-slate-200 mt-1 leading-none">{fact.value}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
