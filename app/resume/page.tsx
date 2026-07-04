'use client';

import React from 'react';
import { timelineData } from '@/lib/data';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Printer, Download, Mail, Phone, Globe, MapPin, Award, CheckCircle } from 'lucide-react';

export default function ResumePage() {
  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  const experience = timelineData.filter((item) => item.type === 'experience');
  const education = timelineData.filter((item) => item.type === 'education' || item.type === 'certification');
  const awards = timelineData.filter((item) => item.type === 'award');

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 text-left print:p-0 print:max-w-full">
      
      {/* Breadcrumbs - hidden in print */}
      <div className="print:hidden">
        <Breadcrumbs />
      </div>

      {/* Interactive Controls Panel - hidden in print */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl border border-blue-100 dark:border-blue-950/20 bg-blue-50/20 dark:bg-blue-950/5 print:hidden">
        <div>
          <h2 className="text-sm font-bold text-slate-800 dark:text-slate-100">Interactive Curriculum Vitae</h2>
          <p className="text-xs text-slate-400">Perfectly adjusted typography sized and styled for direct physical printers or PDF generations.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold shadow-md inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-4 h-4" /> Print / Save as PDF
          </button>
        </div>
      </div>

      {/* Main Resume Sheet Container */}
      <div className="p-8 sm:p-12 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-lg text-slate-800 dark:text-slate-100 space-y-10 print:border-none print:shadow-none print:p-0">
        
        {/* Document Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-200 dark:border-slate-850">
          <div className="space-y-1">
            <h1 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
              Suvo Dev
            </h1>
            <p className="text-sm font-bold text-blue-600 dark:text-sky-400 font-mono tracking-wide">
              SENIOR UI/UX DESIGNER &amp; PRODUCT ARCHITECT
            </p>
          </div>

          {/* Credentials Contact Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-xs text-slate-500 dark:text-slate-400 font-mono">
            <div className="flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-blue-600" /> suvodev.hz@gmail.com
            </div>
            <div className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-blue-600" /> +1 (555) 432-8921
            </div>
            <div className="flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-blue-600" /> www.suvodev.com
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-blue-600" /> New York, NY (Remote)
            </div>
          </div>
        </div>

        {/* Executive summary statement */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 font-mono">Executive Summary</h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Highly systematic and detail-focused UI/UX Designer with over six years of professional experience driving digital product architectures. Specializes in designing fully tokenized scalable design systems inside Figma, conducting rigorous multi-variate diagnostic user research audits, and collaborating seamlessly with frontend development squads to optimize conversion metrics and reduce cognitive loading.
          </p>
        </div>

        {/* Experience segment */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 font-mono pb-1.5 border-b border-slate-100 dark:border-slate-850">
            Professional Experience
          </h3>
          <div className="space-y-6">
            {experience.map((exp) => (
              <div key={exp.id} className="grid grid-cols-1 md:grid-cols-12 gap-2 text-left">
                <div className="md:col-span-3 text-xs font-mono font-bold text-blue-600 dark:text-sky-400">
                  {exp.year}
                </div>
                <div className="md:col-span-9 space-y-1">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {exp.title}
                  </h4>
                  <span className="text-xs font-semibold text-slate-500 block">
                    {exp.organization}
                  </span>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skills grid split */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
          
          {/* Education & Certifications */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 font-mono pb-1.5 border-b border-slate-100 dark:border-slate-850">
              Education &amp; Certifications
            </h3>
            <div className="space-y-4">
              {education.map((edu) => (
                <div key={edu.id} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="font-bold text-blue-600 dark:text-sky-400">{edu.year}</span>
                    <span className="text-slate-400">{edu.organization}</span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">{edu.title}</h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed">{edu.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Honors & Accolades */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 font-mono pb-1.5 border-b border-slate-100 dark:border-slate-850">
              Honors &amp; Accolades
            </h3>
            <div className="space-y-4">
              {awards.map((aw) => (
                <div key={aw.id} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="font-bold text-blue-600 dark:text-sky-400">{aw.year}</span>
                    <span className="text-slate-400 flex items-center gap-1"><Award className="w-3.5 h-3.5 text-amber-500" /> Verified</span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">{aw.title}</h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed">{aw.description}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Core Competencies bar */}
        <div className="space-y-4 pt-2">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 font-mono pb-1.5 border-b border-slate-100 dark:border-slate-850">
            Design Tokens &amp; Technical Tools
          </h3>
          <div className="flex flex-wrap gap-2 text-xs">
            {['Figma Professional', 'Miro Audits', 'Wireframing', 'Prototyping', 'Auto-Layout Nesting', 'Typography Mapping', 'WCAG Accessibility Standards', 'Diagnostic User Research Interviews', 'Next.js Frontend Prototyping', 'Tailwind CSS Classes', 'WordPress Custom Dev'].map((comp) => (
              <span
                key={comp}
                className="px-3 py-1 bg-slate-50 dark:bg-slate-900 border border-slate-150 dark:border-slate-850 rounded text-xs font-medium text-slate-700 dark:text-slate-300 flex items-center gap-1"
              >
                <CheckCircle className="w-3.5 h-3.5 text-blue-600 dark:text-sky-400" />
                {comp}
              </span>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
