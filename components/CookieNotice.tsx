'use client';

import React from 'react';
import { useApp } from './ThemeProvider';
import { ShieldAlert, X } from 'lucide-react';

export default function CookieNotice() {
  const { cookieAccepted, acceptCookies } = useApp();

  if (cookieAccepted) return null;

  return (
    <div className="fixed bottom-6 left-6 right-6 md:left-auto md:right-6 md:max-w-md z-40 animate-in slide-in-from-bottom-5 fade-in duration-300">
      <div className="bg-slate-900/90 dark:bg-slate-950/95 backdrop-blur-md border border-slate-800 rounded-xl shadow-2xl p-5 flex flex-col gap-4 text-slate-100">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-blue-600/20 text-blue-400 mt-0.5 shrink-0">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-semibold tracking-tight">Privacy &amp; Custom Experience</h4>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              We use cookie configurations to persist your visual themes (light/dark modes), track search selections, and personalize newsletter invitations to respect your browsing comfort.
            </p>
          </div>
        </div>
        <div className="flex items-center justify-end gap-3 text-xs">
          <button
            onClick={acceptCookies}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-white font-medium shadow-lg hover:shadow-blue-500/20 transition-all cursor-pointer"
          >
            Accept Cookies
          </button>
        </div>
      </div>
    </div>
  );
}
