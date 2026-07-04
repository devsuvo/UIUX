'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useApp } from './ThemeProvider';
import { services, projects } from '@/lib/data';
import {
  Sun,
  Moon,
  Search,
  Menu,
  X,
  ChevronDown,
  Sparkles,
  ArrowRight,
  Monitor,
  LayoutGrid,
  Laptop
} from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Services', href: '/services', hasMega: true },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Testimonials', href: '/testimonials' },
  { label: 'Blog', href: '/blog' },
  { label: 'Resume', href: '/resume' },
];

export default function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme, setSearchOpen } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesHovered, setServicesHovered] = useState(false);

  // Monitor scrolling to add frosted glass styles
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on path changes
  useEffect(() => {
    if (mobileOpen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setMobileOpen(false);
    }
  }, [pathname, mobileOpen]);

  const toggleMobileMenu = () => setMobileOpen(!mobileOpen);

  // Featured project for mega menu
  const featuredProj = projects[0];

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 dark:bg-slate-950/80 backdrop-blur-md shadow-lg border-b border-slate-100 dark:border-slate-800'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group select-none">
            <span className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-sky-400 flex items-center justify-center text-white font-extrabold text-lg shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-all">
              SD
            </span>
            <div>
              <span className="text-base sm:text-lg font-bold tracking-tight text-slate-800 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors">
                Suvo Dev
              </span>
              <span className="block text-[10px] text-slate-400 font-mono -mt-1 uppercase tracking-widest">
                UI/UX Portfolio
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;

              if (link.hasMega) {
                return (
                  <div
                    key={link.label}
                    className="relative"
                    onMouseEnter={() => setServicesHovered(true)}
                    onMouseLeave={() => setServicesHovered(false)}
                  >
                    <Link
                      href={link.href}
                      className={`px-3 py-2 text-sm font-medium rounded-lg flex items-center gap-1 hover:bg-slate-100 dark:hover:bg-slate-900 transition-all ${
                        isActive
                          ? 'text-blue-600 dark:text-sky-400 bg-blue-50/50 dark:bg-slate-900/50'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {link.label}
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-300 ${
                          servicesHovered ? 'rotate-180 text-blue-600 dark:text-sky-400' : ''
                        }`}
                      />
                    </Link>

                    {/* Mega Menu Dropdown */}
                    <div
                      className={`absolute left-1/2 -translate-x-[45%] top-full w-[720px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-6 grid grid-cols-12 gap-6 transition-all duration-300 origin-top ${
                        servicesHovered
                          ? 'opacity-100 visible translate-y-2'
                          : 'opacity-0 invisible -translate-y-2'
                      }`}
                    >
                      {/* Left Column: Quick list of top 6 services */}
                      <div className="col-span-7 space-y-4">
                        <div className="flex items-center gap-2 text-xs font-bold text-slate-400 tracking-wider uppercase font-mono border-b border-slate-100 dark:border-slate-800 pb-2">
                          <LayoutGrid className="w-3.5 h-3.5 text-blue-500" />
                          Core Design Services
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          {services.slice(0, 6).map((srv) => (
                            <Link
                              key={srv.id}
                              href={`/services#${srv.id}`}
                              className="p-2 rounded-xl border border-transparent hover:border-slate-150 dark:hover:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/40 text-left transition-all group"
                            >
                              <div className="text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors">
                                {srv.title}
                              </div>
                              <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">
                                {srv.description}
                              </p>
                            </Link>
                          ))}
                        </div>
                        <div className="pt-2 text-left">
                          <Link
                            href="/services"
                            className="inline-flex items-center text-xs font-bold text-blue-600 dark:text-sky-400 hover:gap-1.5 transition-all"
                          >
                            Explore All 10 Specializations <ArrowRight className="w-3 h-3 ml-1" />
                          </Link>
                        </div>
                      </div>

                      {/* Right Column: Mini case study spotlight */}
                      <div className="col-span-5 bg-slate-50 dark:bg-slate-800/40 rounded-xl p-4 flex flex-col justify-between border border-slate-100 dark:border-slate-800">
                        <div>
                          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400 tracking-wider uppercase font-mono mb-2">
                            <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                            Case Study Spotlight
                          </div>
                          <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                            {featuredProj.title}
                          </h4>
                          <p className="text-xs text-slate-400 mt-1 line-clamp-3">
                            {featuredProj.summary}
                          </p>
                        </div>
                        <div className="pt-4 border-t border-slate-200/50 dark:border-slate-800/50">
                          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-mono mb-2">
                            <span>Impact:</span>
                            <span className="font-bold text-emerald-500">{featuredProj.metrics[0].value}</span>
                          </div>
                          <Link
                            href={`/portfolio/${featuredProj.id}`}
                            className="w-full py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-center text-xs font-semibold block transition-colors shadow"
                          >
                            Read Full Breakdown
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`px-3 py-2 text-sm font-medium rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 transition-all ${
                    isActive
                      ? 'text-blue-600 dark:text-sky-400 bg-blue-50/50 dark:bg-slate-900/50'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Controls: Search, Theme Toggle, CTA, and Mobile Menu */}
          <div className="flex items-center gap-2">
            {/* Search Trigger */}
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2 rounded-lg text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors cursor-pointer"
              aria-label="Search"
            >
              <Search className="w-4.5 h-4.5" />
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors cursor-pointer"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun className="w-4.5 h-4.5 text-amber-400" />
              ) : (
                <Moon className="w-4.5 h-4.5 text-slate-700" />
              )}
            </button>

            {/* Hire Me CTA Button */}
            <Link
              href="/contact"
              className="hidden sm:inline-flex px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-lg shadow-md shadow-blue-500/10 hover:shadow-blue-500/20 transition-all cursor-pointer"
            >
              Hire Me
            </Link>

            {/* Mobile Hamburger menu */}
            <button
              onClick={toggleMobileMenu}
              className="lg:hidden p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors cursor-pointer"
              aria-label="Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      <div
        className={`fixed inset-0 top-16 z-30 lg:hidden bg-slate-950/60 backdrop-blur-sm transition-all duration-300 ${
          mobileOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
        onClick={toggleMobileMenu}
      />

      {/* Mobile Drawer Panel */}
      <div
        className={`fixed right-0 top-16 bottom-0 w-full sm:max-w-xs bg-white dark:bg-slate-900 border-l border-slate-150 dark:border-slate-800 p-6 flex flex-col justify-between z-30 lg:hidden transition-transform duration-300 ${
          mobileOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="space-y-4">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono border-b border-slate-100 dark:border-slate-800 pb-2 mb-4">
            Navigation
          </div>
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`px-3 py-3 text-sm font-semibold rounded-xl flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all ${
                    isActive
                      ? 'text-blue-600 dark:text-sky-400 bg-blue-50/50 dark:bg-slate-900/50'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {link.label}
                  {link.hasMega && <Sparkles className="w-3.5 h-3.5 text-amber-500" />}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="space-y-3 pt-6 border-t border-slate-100 dark:border-slate-800">
          <Link
            href="/contact"
            className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-center text-sm font-bold block shadow shadow-blue-500/20"
          >
            Start a Project
          </Link>
          <div className="text-center text-[10px] text-slate-400 font-mono">
            © 2026 Suvo Dev. All Rights Reserved.
          </div>
        </div>
      </div>
    </header>
  );
}
