'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { projects, services, blogPosts, testimonials, clientLogos } from '@/lib/data';
import {
  ArrowRight,
  Download,
  Linkedin,
  Github,
  Dribbble,
  Compass,
  Star,
  Layers,
  Search,
  Layout,
  Activity,
  Smartphone,
  Grid,
  Sparkles,
  ShoppingBag,
  BookOpen,
  RefreshCw,
  UserCheck,
  CheckCircle2,
  Quote,
  TrendingUp,
  Calendar
} from 'lucide-react';

// Map icon names to lucide icons
const iconMap: Record<string, React.ComponentType<any>> = {
  Layers,
  Search,
  Layout,
  Activity,
  Smartphone,
  Grid,
  Sparkles,
  ShoppingBag,
  BookOpen,
  RefreshCw
};

export default function HomePage() {
  return (
    <div className="overflow-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center justify-center py-20 px-4 md:px-8 border-b border-slate-100 dark:border-slate-900 bg-gradient-to-b from-blue-50/20 via-transparent to-transparent dark:from-slate-950 dark:to-slate-950">
        
        {/* Animated Background Gradients & Elements */}
        <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-blue-600/15 dark:bg-blue-600/10 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-sky-400/15 dark:bg-sky-500/10 rounded-full blur-[100px] translate-x-1/2 translate-y-1/2" />
        
        {/* Floating Design Elements */}
        <motion.div 
          className="absolute top-[20%] right-[15%] hidden md:block bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3 rounded-2xl shadow-2xl"
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400">Figma Prototype Active</span>
          </div>
        </motion.div>

        <motion.div 
          className="absolute bottom-[20%] left-[10%] hidden md:block bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3.5 rounded-2xl shadow-2xl"
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        >
          <div className="flex items-center gap-3">
            <div className="p-1.5 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-sky-400">
              <TrendingUp className="w-4 h-4" />
            </div>
            <div>
              <span className="block text-xs font-bold text-slate-800 dark:text-slate-200">+145% Conversions</span>
              <span className="text-[10px] text-slate-400">Product Metric Driven</span>
            </div>
          </div>
        </motion.div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-blue-200/60 dark:border-blue-500/20 bg-blue-50/50 dark:bg-blue-950/30 text-blue-700 dark:text-sky-400 text-xs font-bold font-mono tracking-wider uppercase mx-auto lg:mx-0"
            >
              <Sparkles className="w-3.5 h-3.5" /> Core UI/UX &amp; Product Expert
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight leading-none text-slate-900 dark:text-slate-50"
            >
              Hi, I&apos;m <span className="bg-gradient-to-r from-blue-600 to-sky-400 bg-clip-text text-transparent">Suvo Dev</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl sm:text-2xl font-bold text-slate-700 dark:text-slate-200 font-display tracking-tight"
            >
              UI/UX Designer Creating Digital Experiences That Users Love
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-base sm:text-lg text-slate-500 dark:text-slate-400 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              I bridge the gap between human anxiety and software capabilities. By pairing rigorous UX research with stunning high-contrast aesthetic designs, I craft digital products that make conversion metrics skyrocket.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <Link
                href="/portfolio"
                className="w-full sm:w-auto px-8 py-3.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-semibold shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 flex items-center justify-center gap-2 transition-all cursor-pointer group"
              >
                View Projects
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/contact"
                className="w-full sm:w-auto px-8 py-3.5 bg-white hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 rounded-xl font-semibold flex items-center justify-center transition-all cursor-pointer"
              >
                Hire Me
              </Link>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex items-center justify-center lg:justify-start space-x-4 pt-4"
            >
              <span className="text-xs text-slate-400 uppercase tracking-widest font-mono">Connect:</span>
              <div className="flex space-x-2">
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900 text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-sky-400 transition-colors" aria-label="LinkedIn">
                  <Linkedin className="w-4 h-4" />
                </a>
                <a href="https://dribbble.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900 text-slate-500 dark:text-slate-400 hover:text-pink-500 dark:hover:text-pink-400 transition-colors" aria-label="Dribbble">
                  <Dribbble className="w-4 h-4" />
                </a>
                <a href="https://behance.net" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900 text-slate-500 dark:text-slate-400 hover:text-blue-500 dark:hover:text-sky-400 transition-colors" aria-label="Behance">
                  <Compass className="w-4 h-4" />
                </a>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors" aria-label="GitHub">
                  <Github className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Profile Column */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-3xl overflow-hidden p-3 bg-gradient-to-tr from-blue-600/30 to-sky-400/30 border border-slate-200/50 dark:border-slate-800 shadow-2xl"
            >
              {/* Profile Image Wrapper */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-900">
                <img
                  src="https://picsum.photos/seed/suvoprofile/600/600"
                  alt="Suvo Dev"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                />
                
                {/* Secondary skills badges float */}
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-1.5 justify-center">
                  <span className="px-2.5 py-1 rounded-md bg-slate-950/80 backdrop-blur-md text-slate-100 text-[10px] font-bold font-mono tracking-wide border border-slate-800">
                    WEB DESIGNER
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-slate-950/80 backdrop-blur-md text-slate-100 text-[10px] font-bold font-mono tracking-wide border border-slate-800">
                    FRONTEND DEV
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-slate-950/80 backdrop-blur-md text-slate-100 text-[10px] font-bold font-mono tracking-wide border border-slate-800">
                    WORDPRESS ARCHITECT
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </section>

      {/* 2. TRUSTED BY SECTION */}
      <section className="py-10 bg-slate-50/50 dark:bg-slate-950 border-b border-slate-150 dark:border-slate-900">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 font-mono mb-6">
            TRUSTED BY GROWING STARTUPS &amp; AGENCIES WORLDWIDE
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-16 opacity-60">
            {clientLogos.map((client) => (
              <div key={client.name} className="flex items-center gap-2">
                <div className="w-5 h-5 rounded bg-blue-600/20 text-blue-600 flex items-center justify-center font-bold text-xs">
                  {client.logo[0]}
                </div>
                <span className="text-sm font-bold text-slate-500 dark:text-slate-400 font-display">
                  {client.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ABOUT PREVIEW SECTION */}
      <section className="py-24 px-4 md:px-8 border-b border-slate-100 dark:border-slate-900 bg-white dark:bg-slate-950/20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 space-y-4">
            <div className="text-xs font-bold text-blue-600 dark:text-sky-400 font-mono uppercase tracking-widest">
              My Philosophy
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
              Transforming complex technical parameters into beautiful digital habits.
            </h2>
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="border border-slate-150 dark:border-slate-800 rounded-xl p-4 bg-slate-50/40 dark:bg-slate-900/10">
                <span className="block text-3xl font-bold text-blue-600 dark:text-sky-400">6+</span>
                <span className="text-xs text-slate-400 font-mono">Years Experience</span>
              </div>
              <div className="border border-slate-150 dark:border-slate-800 rounded-xl p-4 bg-slate-50/40 dark:bg-slate-900/10">
                <span className="block text-3xl font-bold text-blue-600 dark:text-sky-400">50+</span>
                <span className="text-xs text-slate-400 font-mono">Delivered Products</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6 text-slate-600 dark:text-slate-400 leading-relaxed text-sm sm:text-base">
            <p>
              Designing beautiful pixels means nothing if users can&apos;t figure out how to accomplish their tasks. I approach every digital layout from a research-first perspective. I deep dive into user frustrations, audit existing conversion funnels, and test low-fidelity layouts prior to implementing visual details.
            </p>
            <p>
              Whether it is a fast-growing financial SaaS startup requiring data-dense grid dashboards or a lifestyle mobile startup demanding fluid sensory feedback loops, I develop bespoke systems tailored precisely for your organization.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row items-start gap-4">
              <Link
                href="/about"
                className="inline-flex items-center text-sm font-bold text-blue-600 dark:text-sky-400 hover:gap-1.5 transition-all group"
              >
                Learn More About My Story <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                href="/resume"
                className="w-full sm:w-auto px-5 py-2.5 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5"
              >
                <Download className="w-4 h-4" /> Download Resume PDF
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* 4. FEATURED PROJECTS SECTION */}
      <section className="py-24 px-4 md:px-8 border-b border-slate-100 dark:border-slate-900 bg-slate-50/20 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="text-xs font-bold text-blue-600 dark:text-sky-400 font-mono uppercase tracking-widest">
                Latest Works
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
                Featured Case Studies
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-sky-400 transition-colors"
            >
              Explore Full Gallery ({projects.length}) &rarr;
            </Link>
          </div>

          {/* Projects Display: High-end custom list layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.slice(0, 2).map((proj) => (
              <div
                key={proj.id}
                className="group relative flex flex-col bg-white dark:bg-slate-900 rounded-2xl border border-slate-150 dark:border-slate-800/80 shadow-lg overflow-hidden hover:shadow-2xl hover:border-slate-250 dark:hover:border-slate-750 transition-all duration-300"
              >
                {/* Image Wrap */}
                <div className="relative h-64 sm:h-72 overflow-hidden bg-slate-50 dark:bg-slate-950 border-b border-slate-100 dark:border-slate-800">
                  <img
                    src={proj.thumbnail}
                    alt={proj.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 px-2.5 py-1 rounded bg-slate-950/80 backdrop-blur-md text-slate-100 text-[10px] font-bold font-mono tracking-wide border border-slate-800">
                    {proj.category.toUpperCase()}
                  </div>
                  {/* Overlay Metric */}
                  <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-bold shadow-lg shadow-blue-600/30">
                    {proj.metrics[0].value} {proj.metrics[0].label}
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2 text-left">
                    <h3 className="text-xl font-bold tracking-tight text-slate-800 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors">
                      {proj.title}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2">
                      {proj.summary}
                    </p>
                  </div>

                  {/* Metadata & Tag Footer */}
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {proj.tags.slice(0, 3).map((tg) => (
                        <span key={tg} className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                          {tg}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={`/portfolio/${proj.id}`}
                      className="inline-flex items-center text-xs font-bold text-blue-600 dark:text-sky-400 group-hover:gap-1.5 transition-all"
                    >
                      Read Case Study <ArrowRight className="w-3.5 h-3.5 ml-1" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. SERVICES PREVIEW */}
      <section className="py-24 px-4 md:px-8 border-b border-slate-100 dark:border-slate-900 bg-white dark:bg-slate-950/20">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="text-xs font-bold text-blue-600 dark:text-sky-400 font-mono uppercase tracking-widest">
              My Core Capabilities
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
              Specialized Product Design Services
            </h2>
            <p className="text-sm text-slate-400">
              Every deliverable is crafted from scratch inside Figma, mapped meticulously to real metrics, and fully responsive.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.slice(0, 6).map((srv) => {
              const IconComp = iconMap[srv.icon] || Layers;
              return (
                <div
                  key={srv.id}
                  className="p-6 rounded-2xl border border-slate-150 dark:border-slate-800 bg-slate-50/20 dark:bg-slate-900/10 text-left space-y-4 hover:border-blue-200 dark:hover:border-sky-500/20 hover:shadow-xl transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-600/20 text-blue-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">
                      {srv.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                      {srv.description}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-slate-150 dark:border-slate-800/40 flex items-center justify-between text-xs">
                    <span className="text-slate-400">Starts from <strong className="text-slate-800 dark:text-slate-200">{srv.priceStartingFrom}</strong></span>
                    <Link href={`/services#${srv.id}`} className="font-bold text-blue-600 dark:text-sky-400 flex items-center gap-1 group-hover:translate-x-1 transition-all">
                      Details &rarr;
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center pt-4">
            <Link
              href="/services"
              className="px-6 py-3 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              See All 10 Services &amp; Starting Rates
            </Link>
          </div>

        </div>
      </section>

      {/* 6. THE PROCESS SECTION */}
      <section className="py-24 px-4 md:px-8 border-b border-slate-100 dark:border-slate-900 bg-slate-50/20 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto space-y-16">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="text-xs font-bold text-blue-600 dark:text-sky-400 font-mono uppercase tracking-widest">
              My Methodology
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
              The 6-Step Design Loop
            </h2>
            <p className="text-sm text-slate-400">
              A transparent, rigorous, and highly responsive strategy ensuring zero surprises.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6 relative">
            
            {/* Step cards */}
            {[
              { num: '01', title: 'Research', desc: 'Conduct interviews, analyze heatmaps, and map competitors.' },
              { num: '02', title: 'Strategy', desc: 'Define goals, prioritize user flows, and lock scopes.' },
              { num: '03', title: 'Wireframe', desc: 'Map low-fidelity greyscale layouts and text flow logic.' },
              { num: '04', title: 'Design', desc: 'Skin custom component visual systems, tokens, and details.' },
              { num: '05', title: 'Testing', desc: 'Run click-tests, verify WCAG contrast, and polish.' },
              { num: '06', title: 'Launch', desc: 'Handoff developer packages, documentation, and follow up.' },
            ].map((step, idx) => (
              <div
                key={step.num}
                className="p-5 rounded-2xl border border-slate-150 dark:border-slate-800 bg-white dark:bg-slate-900 text-left space-y-3 relative overflow-hidden"
              >
                {/* Floating sequence background numbers */}
                <div className="absolute top-2 right-2 text-4xl font-extrabold text-slate-100 dark:text-slate-850 select-none font-mono tracking-tight leading-none">
                  {step.num}
                </div>
                <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-600/20 text-blue-600 dark:text-sky-400 flex items-center justify-center font-bold text-xs font-mono">
                  {idx + 1}
                </div>
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 pt-1">
                  {step.title}
                </h3>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* 7. TESTIMONIALS SECTION */}
      <section className="py-24 px-4 md:px-8 border-b border-slate-100 dark:border-slate-900 bg-white dark:bg-slate-950/20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-4 space-y-4 text-left">
            <div className="text-xs font-bold text-blue-600 dark:text-sky-400 font-mono uppercase tracking-widest">
              Success Stories
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
              What Clients Say
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Real outcomes from real partnerships. I measure my design success entirely through the metric leaps achieved by my clients.
            </p>
            <div className="pt-4">
              <Link
                href="/testimonials"
                className="inline-flex items-center text-sm font-bold text-blue-600 dark:text-sky-400 hover:gap-1.5 transition-all group"
              >
                View Video Testimonials <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Testimonial cards grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {testimonials.slice(0, 2).map((test) => (
              <div
                key={test.id}
                className="p-6 rounded-2xl border border-slate-150 dark:border-slate-800 bg-slate-50/20 dark:bg-slate-900/10 text-left flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-blue-500/20" />
                  <p className="text-xs text-slate-400 leading-relaxed italic">
                    &quot;{test.quote}&quot;
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-slate-150 dark:border-slate-800/40">
                  <img
                    src={test.avatar}
                    alt={test.name}
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full object-cover shrink-0"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">{test.name}</h4>
                    <span className="text-[10px] text-slate-400 block">{test.role} &bull; {test.company}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 8. BLOG PREVIEW SECTION */}
      <section className="py-24 px-4 md:px-8 border-b border-slate-100 dark:border-slate-900 bg-slate-50/20 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="text-xs font-bold text-blue-600 dark:text-sky-400 font-mono uppercase tracking-widest">
                Design Intelligence
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
                Latest Articles &amp; Advice
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-sky-400 transition-colors"
            >
              See All Articles ({blogPosts.length}) &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {blogPosts.slice(0, 2).map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.id}`}
                className="group flex flex-col sm:flex-row bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-2xl overflow-hidden hover:shadow-xl hover:border-slate-200 dark:hover:border-slate-750 transition-all text-left"
              >
                {/* Left image or graphic representation */}
                <div className="sm:w-1/3 bg-slate-100 dark:bg-slate-800 relative h-48 sm:h-auto min-h-[160px]">
                  <img
                    src={`https://picsum.photos/seed/${post.id}/300/300`}
                    alt={post.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                  />
                  <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-slate-950/80 backdrop-blur-md text-slate-100 text-[9px] font-mono border border-slate-800 uppercase">
                    {post.category}
                  </div>
                </div>

                {/* Right text box */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-[10px] text-slate-400 font-mono">
                      <Calendar className="w-3 h-3" />
                      <span>{post.date}</span>
                      <span>&bull;</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-xs text-slate-400 line-clamp-2">
                      {post.summary}
                    </p>
                  </div>
                  <div className="pt-2 text-xs font-semibold text-blue-600 dark:text-sky-400 flex items-center gap-1 group-hover:gap-1.5 transition-all">
                    Read Article <ArrowRight className="w-3 h-3" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </section>

      {/* 9. CONTACT CTA SECTION */}
      <section className="py-24 px-4 md:px-8 border-b border-slate-100 dark:border-slate-900 bg-gradient-to-t from-blue-50/10 via-transparent to-transparent dark:from-slate-950 dark:to-slate-950 text-center relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-3xl mx-auto space-y-6 relative z-10">
          <div className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full border border-blue-200/60 dark:border-blue-500/20 bg-blue-50/50 dark:bg-blue-950/30 text-blue-700 dark:text-sky-400 text-xs font-mono font-bold uppercase tracking-wider">
            Available For Remote Projects
          </div>
          <h2 className="text-4xl sm:text-5xl font-display font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
            Let&apos;s Build Something Spectacular Together
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto leading-relaxed">
            Have an exciting startup idea or a legacy portal in need of massive UX validation? Get in touch to schedule a free 30-minute visual discovery consultation.
          </p>
          <div className="pt-4">
            <Link
              href="/contact"
              className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold shadow-xl shadow-blue-500/20 hover:shadow-blue-500/30 inline-flex items-center gap-2 transition-all cursor-pointer group"
            >
              Schedule Consultation
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
