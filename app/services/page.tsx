'use client';

import React, { useState } from 'react';
import { services } from '@/lib/data';
import Breadcrumbs from '@/components/Breadcrumbs';
import {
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
  Plus,
  Minus,
  Check,
  ChevronRight,
  ArrowRight,
  HelpCircle
} from 'lucide-react';
import Link from 'next/link';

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

const faqs = [
  { q: "What is your typical project turnaround duration?", a: "Turnaround times vary by scope. A single landing page re-engineering takes 1-2 weeks, while a comprehensive SaaS analytics system or structured mobile wellness platform generally spans 8-12 weeks." },
  { q: "Do you design directly inside Figma?", a: "Yes. All interfaces are created from scratch inside Figma utilizing tokenized components, nested auto-layouts, custom responsive variants, and fully annotated specifications ready for engineering handoff." },
  { q: "Can you collaborate with our existing developer squad?", a: "Absolutely. I pride myself on having a computer science background. I write clean documentation, provide Tailwind config parameters, and walk through layout files directly with your engineering team." },
  { q: "Do you offer web coding or WordPress programming services?", a: "Yes! While my focus is UI/UX, I specialize in building light React frontend prototypes (Next.js, Tailwind CSS) and custom headless or Gutenberg WordPress themes." },
  { q: "What do your starting pricing packages include?", a: "Every service package includes thorough competitive analysis, low-fidelity sketching, high-fidelity responsive layout designs (Desktop/Mobile), and a fully clickable interactive prototype." },
  { q: "How do we get started with a consultation?", a: "Simply visit the Contact page to schedule a free 30-minute visual discovery call. We will go through your layout, review target metrics, and lock in a custom proposal." }
];

export default function ServicesPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setActiveFaq(activeFaq === idx ? null : idx);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16 text-left">
      
      {/* Breadcrumbs */}
      <Breadcrumbs />

      {/* Header section */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-blue-200/60 dark:border-blue-500/20 bg-blue-50/50 dark:bg-blue-950/30 text-blue-700 dark:text-sky-400 text-xs font-bold font-mono">
          <Layers className="w-3.5 h-3.5" /> Capabilities
        </div>
        <h1 className="text-4xl font-display font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
          Professional UI/UX Services
        </h1>
        <p className="text-sm sm:text-base text-slate-400 max-w-2xl">
          I provide industrial-grade design capabilities to transform raw business requirements into highly polished, intuitive, and conversion-focused visual assets.
        </p>
      </div>

      {/* Services List Block */}
      <div className="space-y-10">
        {services.map((srv) => {
          const IconComp = iconMap[srv.icon] || Layers;
          return (
            <div
              key={srv.id}
              id={srv.id}
              className="scroll-mt-24 p-6 sm:p-8 rounded-3xl border border-slate-150 dark:border-slate-850 bg-white dark:bg-slate-900/20 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-8 items-start hover:border-slate-200 dark:hover:border-slate-850 transition-colors"
            >
              {/* Left col: Title, description, price */}
              <div className="lg:col-span-4 space-y-4 text-left">
                <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-600/20 text-blue-600 dark:text-sky-400 flex items-center justify-center">
                  <IconComp className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-slate-50">{srv.title}</h3>
                  <span className="inline-block text-xs font-mono text-slate-400">SERVICE CATEGORY</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  {srv.description}
                </p>
                <div className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 rounded-xl">
                  <span className="block text-[10px] font-bold tracking-wider text-slate-400 uppercase font-mono">ESTIMATED RATE</span>
                  <span className="text-xl font-extrabold text-blue-600 dark:text-sky-400 mt-1 block">
                    Starting from {srv.priceStartingFrom}
                  </span>
                </div>
              </div>

              {/* Right col: Benefits, Process, Deliverables */}
              <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 lg:pt-0 lg:border-l lg:border-slate-100 lg:dark:border-slate-850 lg:pl-8">
                
                {/* Benefits */}
                <div className="space-y-3">
                  <span className="block text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">KEY BENEFITS</span>
                  <ul className="space-y-2">
                    {srv.benefits.map((b, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="text-slate-500 dark:text-slate-450 leading-relaxed">{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Process & Deliverables */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <span className="block text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">THE ROADMAP</span>
                    <div className="space-y-1 text-xs">
                      {srv.process.map((p, idx) => (
                        <div key={idx} className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                          <span className="w-4 h-4 rounded bg-slate-100 dark:bg-slate-950 text-[10px] font-mono flex items-center justify-center font-bold">{idx+1}</span>
                          <span className="truncate">{p}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-850">
                    <span className="block text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">DELIVERABLES</span>
                    <div className="flex flex-wrap gap-1">
                      {srv.deliverables.map((d, idx) => (
                        <span key={idx} className="px-2 py-0.5 bg-slate-100 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 rounded text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            </div>
          );
        })}
      </div>

      {/* FAQ SECTION */}
      <section className="space-y-8 pt-12 border-t border-slate-150 dark:border-slate-900">
        <div className="max-w-2xl text-left space-y-2">
          <div className="text-xs font-bold text-blue-600 dark:text-sky-400 font-mono uppercase tracking-widest">
            FAQ
          </div>
          <h2 className="text-3xl font-display font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {faqs.map((faq, idx) => {
            const isOpen = activeFaq === idx;
            return (
              <div
                key={idx}
                className="p-5 rounded-2xl border border-slate-150 dark:border-slate-850 bg-white dark:bg-slate-900/20 text-left space-y-3 cursor-pointer select-none transition-all hover:border-slate-200 dark:hover:border-slate-800"
                onClick={() => toggleFaq(idx)}
              >
                <div className="flex items-center justify-between gap-4">
                  <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                    <HelpCircle className="w-4.5 h-4.5 text-blue-500 shrink-0" />
                    {faq.q}
                  </h4>
                  <span className="p-1 rounded-lg bg-slate-50 dark:bg-slate-950 text-slate-400 shrink-0">
                    {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </span>
                </div>
                {isOpen && (
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed pt-2 border-t border-slate-100 dark:border-slate-850 animate-in fade-in slide-in-from-top-1">
                    {faq.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* FAQ Contact footer */}
        <div className="p-6 rounded-2xl bg-blue-600 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left">
          <div>
            <h4 className="text-base font-bold font-display">Have a distinct product query?</h4>
            <p className="text-xs text-blue-100">Schedule a direct conversation with Suvo to review detailed scopes.</p>
          </div>
          <Link
            href="/contact"
            className="px-5 py-2.5 bg-slate-950 hover:bg-slate-900 text-white rounded-xl text-xs font-bold shadow-md inline-flex items-center gap-1 transition-all shrink-0 cursor-pointer text-center justify-center"
          >
            Schedule discovered call <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

    </div>
  );
}
