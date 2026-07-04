'use client';

import React, { useState } from 'react';
import { useApp } from './ThemeProvider';
import { Mail, X, Check, Gift, Sparkles } from 'lucide-react';

export default function NewsletterPopup() {
  const { newsletterOpen, setNewsletterOpen } = useApp();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  if (!newsletterOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    localStorage.setItem('suvo-portfolio-newsletter', 'subscribed');
    setSubscribed(true);
    setTimeout(() => {
      setNewsletterOpen(false);
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity duration-300"
        onClick={() => setNewsletterOpen(false)}
      />

      {/* Card */}
      <div className="relative w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-6 sm:p-8 text-center animate-in fade-in zoom-in-95 duration-200 overflow-hidden">
        {/* Background Accent glow */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-600/10 dark:bg-sky-400/10 rounded-full blur-2xl" />

        <button
          onClick={() => setNewsletterOpen(false)}
          className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {!subscribed ? (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-600/20 text-blue-600 dark:text-sky-400 flex items-center justify-center mx-auto mb-2">
              <Mail className="w-6 h-6" />
            </div>

            <div>
              <h3 className="text-xl font-bold tracking-tight text-slate-800 dark:text-slate-100 flex items-center justify-center gap-1.5">
                Get Weekly UX Insights <Sparkles className="w-4.5 h-4.5 text-amber-500 fill-amber-500" />
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                Join 10,000+ designers and founders subscribing for highly technical auto-layout tips, free UI kit components, and custom case study dissections.
              </p>
            </div>

            {/* Gift Item */}
            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-3 flex items-center gap-3 border border-slate-150 dark:border-slate-800 text-left">
              <div className="p-1.5 rounded-md bg-amber-100 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400">
                <Gift className="w-4.5 h-4.5" />
              </div>
              <div className="text-xs">
                <span className="font-semibold text-slate-700 dark:text-slate-200">Welcome Reward:</span> Get Suvo&apos;s Premium Figma Wireframing Kit for free immediately after subscribing!
              </div>
            </div>

            <div className="space-y-2 text-left">
              <label htmlFor="newsletter-email" className="text-xs font-semibold text-slate-400 tracking-wide uppercase">
                Your Email Address
              </label>
              <div className="relative">
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 dark:focus:ring-sky-400 text-sm transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-500 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-xl text-white font-semibold shadow-lg shadow-blue-600/20 hover:shadow-blue-600/30 transition-all cursor-pointer text-sm"
            >
              Subscribe &amp; Download Kit
            </button>

            <p className="text-[10px] text-slate-400">
              No spam. Unsubscribe with 1-click anytime.
            </p>
          </form>
        ) : (
          <div className="space-y-4 py-8 animate-in fade-in zoom-in-95 duration-300">
            <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
              <Check className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-xl font-bold tracking-tight text-slate-800 dark:text-slate-100">You are Subscribed!</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                Check your inbox in seconds for the Figma Wireframing Kit download link. Welcome aboard!
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
