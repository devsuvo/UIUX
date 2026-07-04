'use client';

import React, { useState } from 'react';
import { testimonials } from '@/lib/data';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Star, Quote, Play, Film, MessageSquare, Heart, Sparkles, CheckCircle } from 'lucide-react';
import Link from 'next/link';

export default function TestimonialsPage() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  // Statistics calculation
  const totalReviews = testimonials.length;
  const ratingSum = testimonials.reduce((acc, curr) => acc + curr.rating, 0);
  const averageRating = (ratingSum / totalReviews).toFixed(1);

  // Separate video testimonials
  const videoTestimonials = testimonials.filter((t) => t.videoUrl !== undefined);
  const successStories = testimonials.filter((t) => t.isSuccessStory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16 text-left">
      
      {/* Breadcrumbs */}
      <Breadcrumbs />

      {/* Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-blue-200/60 dark:border-blue-500/20 bg-blue-50/50 dark:bg-blue-950/30 text-blue-700 dark:text-sky-400 text-xs font-bold font-mono">
          <Heart className="w-3.5 h-3.5" /> Client Love
        </div>
        <h1 className="text-4xl font-display font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
          Global Client Testimonials
        </h1>
        <p className="text-sm sm:text-base text-slate-400 max-w-2xl">
          I establish long-term partnerships with tech founders, creative directors, and product teams. Here is the feedback they have shared regarding our visual outcomes.
        </p>
      </div>

      {/* Ratings Overview & Stats block */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-8 p-6 sm:p-8 rounded-3xl border border-slate-150 dark:border-slate-850 bg-white dark:bg-slate-900/20 shadow-sm items-center">
        {/* Left Side: Score card */}
        <div className="md:col-span-4 text-center md:border-r md:border-slate-100 md:dark:border-slate-850 md:pr-8 space-y-2">
          <span className="text-5xl font-extrabold text-blue-600 dark:text-sky-400 font-display">
            {averageRating}
          </span>
          <div className="flex items-center justify-center gap-1 text-amber-500 py-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-amber-500" />
            ))}
          </div>
          <span className="text-xs text-slate-400 block font-mono">AVERAGE SATISFACTION RATING</span>
        </div>

        {/* Right Side: Grid stats */}
        <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left sm:pl-8">
          <div className="space-y-1">
            <span className="block text-2xl font-extrabold text-slate-800 dark:text-slate-200">98.5%</span>
            <span className="text-xs text-slate-400 block font-mono">RECOMMENDATION RATE</span>
          </div>
          <div className="space-y-1">
            <span className="block text-2xl font-extrabold text-slate-800 dark:text-slate-200">50+</span>
            <span className="text-xs text-slate-400 block font-mono">VERIFIED PROJECT REVIEWS</span>
          </div>
          <div className="space-y-1">
            <span className="block text-2xl font-extrabold text-slate-800 dark:text-slate-200">4.9 / 5</span>
            <span className="text-xs text-slate-400 block font-mono">APP STORE MEDIAN RATING</span>
          </div>
        </div>
      </section>

      {/* 2. VIDEO TESTIMONIALS */}
      <section className="space-y-8">
        <div className="space-y-2">
          <div className="text-xs font-bold text-blue-600 dark:text-sky-400 font-mono uppercase tracking-widest">
            Media Interviews
          </div>
          <h2 className="text-3xl font-display font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
            Video Testimonials
          </h2>
          <p className="text-sm text-slate-400">
            Click to watch clients recount our design process and the metric jumps their products experienced post-launch.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {videoTestimonials.map((t) => (
            <div
              key={t.id}
              className="group relative rounded-2xl overflow-hidden border border-slate-150 dark:border-slate-800 bg-slate-900 text-slate-100 aspect-video flex items-center justify-center shadow-lg"
            >
              {activeVideo === t.id ? (
                /* Video Playback Representation */
                <div className="absolute inset-0 bg-slate-950 flex flex-col items-center justify-center p-6 space-y-4 text-center z-20 animate-in fade-in duration-300">
                  <div className="w-12 h-12 rounded-full border-2 border-dashed border-sky-400 animate-spin flex items-center justify-center text-sky-400">
                    <Film className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-sky-400 font-mono">BUFFERING TESTIMONIAL...</h4>
                    <p className="text-xs text-slate-400 max-w-xs mt-1">
                      Connecting with Secure Video Gateway to stream {t.name}&apos;s success recap.
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveVideo(null)}
                    className="text-xs text-rose-500 underline font-mono cursor-pointer"
                  >
                    Close Playback
                  </button>
                </div>
              ) : (
                /* Static placeholder with play button */
                <>
                  <div className="absolute inset-0 bg-slate-950/60 group-hover:bg-slate-950/40 transition-colors z-10" />
                  <img
                    src={t.videoUrl}
                    alt={t.name}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover z-0 group-hover:scale-102 transition-transform duration-500"
                  />
                  
                  {/* Floating badge */}
                  <div className="absolute top-4 left-4 z-20 px-2.5 py-1 rounded bg-blue-600 text-white text-[9px] font-bold font-mono tracking-wider shadow border border-blue-500/20">
                    PARTNER VIDEO REVIEW
                  </div>

                  <button
                    onClick={() => setActiveVideo(t.id)}
                    className="w-16 h-16 rounded-full bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center shadow-2xl relative z-20 hover:scale-110 active:scale-95 transition-all cursor-pointer"
                    aria-label="Play testimonial"
                  >
                    <Play className="w-6 h-6 fill-white ml-1" />
                  </button>

                  <div className="absolute bottom-4 left-4 right-4 text-left z-20">
                    <span className="block text-sm font-extrabold tracking-tight">{t.name}</span>
                    <span className="text-[10px] text-slate-300 font-mono block -mt-0.5">{t.role} &bull; {t.company}</span>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 3. CASE SUCCESS STORIES */}
      <section className="space-y-8">
        <div className="space-y-2">
          <div className="text-xs font-bold text-blue-600 dark:text-sky-400 font-mono uppercase tracking-widest">
            Case Partnerships
          </div>
          <h2 className="text-3xl font-display font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
            Case Success Stories
          </h2>
          <p className="text-sm text-slate-400">
            In-depth breakdowns where our visual configurations directly correlated with positive corporate bottom lines.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {successStories.map((story) => (
            <div
              key={story.id}
              className="p-5 rounded-2xl border border-slate-150 dark:border-slate-850 bg-white dark:bg-slate-900/20 text-left flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-xs text-emerald-500 font-mono font-bold">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" /> METRICS VALIDATED
                </div>
                <h4 className="text-base font-bold text-slate-850 dark:text-slate-100 leading-snug">
                  How Suvo scaled {story.company}&apos;s customer acquisition funnel.
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed italic">
                  &quot;{story.quote}&quot;
                </p>
              </div>

              <div className="flex items-center gap-3 pt-3 border-t border-slate-100 dark:border-slate-850">
                <img
                  src={story.avatar}
                  alt={story.name}
                  referrerPolicy="no-referrer"
                  className="w-8 h-8 rounded-full object-cover shrink-0"
                />
                <div>
                  <h5 className="text-xs font-bold text-slate-800 dark:text-slate-200">{story.name}</h5>
                  <span className="text-[9px] text-slate-400 block">{story.role} &bull; {story.company}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. CLIENT REVIEWS GRID */}
      <section className="space-y-8">
        <div className="space-y-2">
          <div className="text-xs font-bold text-blue-600 dark:text-sky-400 font-mono uppercase tracking-widest">
            The Gallery
          </div>
          <h2 className="text-3xl font-display font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
            Client Review Feed
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((test) => (
            <div
              key={test.id}
              className="p-6 rounded-2xl border border-slate-150 dark:border-slate-850 bg-white dark:bg-slate-900/15 text-left flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />
                  ))}
                </div>
                <Quote className="w-8 h-8 text-blue-600/10 shrink-0" />
                <p className="text-xs sm:text-sm text-slate-550 dark:text-slate-405 leading-relaxed italic">
                  &quot;{test.quote}&quot;
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-slate-100 dark:border-slate-850/60">
                <img
                  src={test.avatar}
                  alt={test.name}
                  referrerPolicy="no-referrer"
                  className="w-9 h-9 rounded-full object-cover shrink-0"
                />
                <div>
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-150">{test.name}</h4>
                  <span className="text-[10px] text-slate-400 block">{test.role} &bull; {test.company}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
