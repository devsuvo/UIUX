'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from './ThemeProvider';
import { services, projects } from '@/lib/data';
import { Mail, Check, Send, Linkedin, Github, Dribbble, Compass } from 'lucide-react';

export default function Footer() {
  const { setSearchOpen } = useApp();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    localStorage.setItem('suvo-portfolio-newsletter', 'subscribed');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 pt-16 pb-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-10">
        
        {/* Column 1: Profile Summary */}
        <div className="md:col-span-4 space-y-4">
          <div className="flex items-center gap-2">
            <span className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-sky-400 flex items-center justify-center text-white font-extrabold text-base shadow">
              SD
            </span>
            <div>
              <span className="text-base font-bold text-slate-100 tracking-tight">
                Suvo Dev
              </span>
              <span className="block text-[9px] text-slate-400 font-mono uppercase tracking-widest">
                UI/UX Portfolio
              </span>
            </div>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">
            UI/UX Designer and Web Architect building gorgeous, accessible, and conversion-optimized digital interfaces for SaaS startups, mobile platforms, and global agencies.
          </p>
          
          {/* Social Links */}
          <div className="flex items-center space-x-3 pt-2">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-slate-800 hover:bg-blue-600 hover:text-white transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="https://dribbble.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-slate-800 hover:bg-pink-600 hover:text-white transition-all"
              aria-label="Dribbble"
            >
              <Dribbble className="w-4 h-4" />
            </a>
            <a
              href="https://behance.net"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-slate-800 hover:bg-blue-500 hover:text-white transition-all"
              aria-label="Behance"
            >
              <Compass className="w-4 h-4" />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 hover:text-white transition-all"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="md:col-span-2 space-y-4">
          <h4 className="text-xs font-bold uppercase text-slate-100 tracking-widest font-mono">
            Navigation
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/" className="hover:text-sky-400 transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-sky-400 transition-colors">
                About Bio
              </Link>
            </li>
            <li>
              <Link href="/portfolio" className="hover:text-sky-400 transition-colors">
                Portfolio
              </Link>
            </li>
            <li>
              <Link href="/resume" className="hover:text-sky-400 transition-colors">
                Resume PDF
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-sky-400 transition-colors">
                Contact &amp; Book
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Services */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="text-xs font-bold uppercase text-slate-100 tracking-widest font-mono">
            Specializations
          </h4>
          <ul className="space-y-2 text-sm">
            {services.slice(0, 5).map((srv) => (
              <li key={srv.id}>
                <Link href={`/services#${srv.id}`} className="hover:text-sky-400 transition-colors block truncate">
                  {srv.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Newsletter */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="text-xs font-bold uppercase text-slate-100 tracking-widest font-mono">
            Substack Digest
          </h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            Subscribe for free weekly design secrets, Figma templates, and UX teardowns.
          </p>

          {!subscribed ? (
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  required
                  className="w-full px-3 py-2 text-sm bg-slate-800 border border-slate-700 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 bottom-1 px-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-md flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Subscribe"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          ) : (
            <div className="p-3 bg-emerald-950/40 border border-emerald-800 rounded-lg text-emerald-400 text-xs flex items-center gap-2">
              <Check className="w-4 h-4 shrink-0" />
              <span>Subscription confirmed! Thank you.</span>
            </div>
          )}
        </div>

      </div>

      {/* Bottom Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
        <div>
          © 2026 Suvo Dev. All Rights Reserved. Styled in modern glassmorphism.
        </div>
        <div className="flex space-x-6">
          <button onClick={() => setSearchOpen(true)} className="hover:text-slate-300 font-mono transition-colors">
            Site Search (Ctrl+K)
          </button>
          <Link href="/testimonials" className="hover:text-slate-300 transition-colors">
            Success Stories
          </Link>
          <Link href="/case-studies" className="hover:text-slate-300 transition-colors">
            UX Audits
          </Link>
        </div>
      </div>
    </footer>
  );
}
