'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbsProps {
  customSegments?: { label: string; href?: string }[];
}

export default function Breadcrumbs({ customSegments }: BreadcrumbsProps) {
  const pathname = usePathname();

  // If we have custom override segments, prioritize rendering them
  if (customSegments) {
    return (
      <nav aria-label="Breadcrumb" className="flex items-center space-x-1.5 text-xs text-slate-400 font-mono">
        <Link href="/" className="hover:text-blue-600 dark:hover:text-sky-400 flex items-center gap-1">
          <Home className="w-3.5 h-3.5" /> Home
        </Link>
        {customSegments.map((segment, idx) => {
          const isLast = idx === customSegments.length - 1;
          return (
            <React.Fragment key={idx}>
              <ChevronRight className="w-3.5 h-3.5 text-slate-300 dark:text-slate-700" />
              {isLast || !segment.href ? (
                <span className="text-slate-600 dark:text-slate-300 font-bold truncate max-w-[160px] sm:max-w-none">
                  {segment.label}
                </span>
              ) : (
                <Link href={segment.href} className="hover:text-blue-600 dark:hover:text-sky-400">
                  {segment.label}
                </Link>
              )}
            </React.Fragment>
          );
        })}
      </nav>
    );
  }

  // Otherwise, automatically derive segments from the active router pathname
  const pathSegments = pathname.split('/').filter((seg) => seg !== '');

  return (
    <nav aria-label="Breadcrumb" className="flex items-center space-x-1.5 text-xs text-slate-400 font-mono">
      <Link href="/" className="hover:text-blue-600 dark:hover:text-sky-400 flex items-center gap-1">
        <Home className="w-3.5 h-3.5" /> Home
      </Link>
      {pathSegments.map((segment, idx) => {
        const isLast = idx === pathSegments.length - 1;
        const href = '/' + pathSegments.slice(0, idx + 1).join('/');
        
        // Capitalize segment label beautifully
        const label = segment
          .replace(/-/g, ' ')
          .replace(/\b\w/g, (char) => char.toUpperCase());

        return (
          <React.Fragment key={idx}>
            <ChevronRight className="w-3.5 h-3.5 text-slate-300 dark:text-slate-700" />
            {isLast ? (
              <span className="text-slate-600 dark:text-slate-300 font-bold truncate max-w-[160px] sm:max-w-none">
                {label}
              </span>
            ) : (
              <Link href={href} className="hover:text-blue-600 dark:hover:text-sky-400">
                {label}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
