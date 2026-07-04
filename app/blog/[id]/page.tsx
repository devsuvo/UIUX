'use client';

import React, { use, useState, useEffect } from 'react';
import Link from 'next/link';
import { blogPosts } from '@/lib/data';
import Breadcrumbs from '@/components/Breadcrumbs';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  Heart,
  MessageSquare,
  Share2,
  Copy,
  Linkedin,
  Twitter,
  Check,
  Send,
  BookOpen
} from 'lucide-react';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function SingleBlogPage({ params }: PageProps) {
  const { id } = use(params);

  // Find matching article
  const postIndex = blogPosts.findIndex((b) => b.id === id);
  const post = blogPosts[postIndex];

  // Progress Bar State
  const [scrollProgress, setScrollProgress] = useState(0);
  const [copied, setCopied] = useState(false);
  const [likes, setLikes] = useState(42);
  const [liked, setLiked] = useState(false);

  // Comments states
  const [commentName, setCommentName] = useState('');
  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState<
    { name: string; date: string; text: string }[]
  >([
    {
      name: 'Amara Vance',
      date: 'April 14, 2026',
      text: 'This is the clearest explanation of functional glassmorphism I have read. The contrast parameters you suggested made a massive difference in my dashboards.'
    },
    {
      name: 'Tyler Kael',
      date: 'April 20, 2026',
      text: 'Thanks for compiling these Auto Layout tokens! Handoff times in our team are literally cut in half since we unified the spacing vocabulary.'
    }
  ]);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress((scrolled / docHeight) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!post) {
    return (
      <div className="max-w-2xl mx-auto py-24 text-center px-4">
        <h2 className="text-2xl font-extrabold text-slate-800 dark:text-slate-100">Article Not Found</h2>
        <p className="text-slate-500 mt-2">The article you are trying to read does not exist or has been archived.</p>
        <Link
          href="/blog"
          className="mt-6 inline-flex items-center gap-1.5 px-5 py-2.5 bg-blue-600 text-white rounded-xl text-xs font-semibold shadow hover:bg-blue-500 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Blog
        </Link>
      </div>
    );
  }

  // Related posts
  const relatedPosts = blogPosts.filter((b) => post.relatedIds.includes(b.id));

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleLike = () => {
    if (liked) {
      setLikes(likes - 1);
    } else {
      setLikes(likes + 1);
    }
    setLiked(!liked);
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentName || !commentText) return;
    setComments([
      ...comments,
      {
        name: commentName,
        date: 'Today',
        text: commentText
      }
    ]);
    setCommentName('');
    setCommentText('');
  };

  // Simple renderer for headers, bullet points, and code boxes inside the data content string
  const renderContent = (text: string) => {
    return text.split('\n').map((line, idx) => {
      if (line.startsWith('### ')) {
        return (
          <h3 key={idx} className="text-lg sm:text-xl font-bold text-slate-800 dark:text-slate-100 mt-6 mb-3 font-display">
            {line.replace('### ', '')}
          </h3>
        );
      }
      if (line.startsWith('* ')) {
        return (
          <li key={idx} className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 list-disc list-inside ml-4 leading-relaxed mb-1.5">
            {line.replace('* ', '')}
          </li>
        );
      }
      if (line.startsWith('/* ') || line.includes('class') || line.includes('background: rgba')) {
        return (
          <pre key={idx} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 text-xs text-blue-600 dark:text-sky-400 font-mono overflow-x-auto my-4 max-w-full">
            <code>{line}</code>
          </pre>
        );
      }
      if (line.trim() === '') {
        return <div key={idx} className="h-3" />;
      }
      return (
        <p key={idx} className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
          {line}
        </p>
      );
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12 text-left relative">
      
      {/* Reading Progress bar */}
      <div className="fixed top-[64px] sm:top-[80px] left-0 right-0 h-1 bg-slate-100 dark:bg-slate-900 z-50">
        <div className="h-full bg-blue-600 dark:bg-sky-400 transition-all duration-75" style={{ width: `${scrollProgress}%` }} />
      </div>

      {/* Top Breadcrumbs & Nav */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-850 pb-4">
        <Breadcrumbs
          customSegments={[
            { label: 'Blog', href: '/blog' },
            { label: post.title },
          ]}
        />
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-blue-600 dark:hover:text-sky-400 font-mono transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Blog
        </Link>
      </div>

      {/* Grid: 8cols content, 4cols sidebar table of contents */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Main Content Column */}
        <article className="lg:col-span-8 space-y-6">
          
          {/* Metadata */}
          <div className="space-y-4">
            <span className="px-2.5 py-1 rounded-md bg-blue-50 dark:bg-blue-600/20 text-blue-700 dark:text-sky-400 text-xs font-bold font-mono">
              {post.category.toUpperCase()}
            </span>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-display font-extrabold text-slate-900 dark:text-slate-50 leading-tight">
              {post.title}
            </h1>
            <div className="flex items-center gap-4 text-xs text-slate-400 font-mono">
              <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {post.date}</span>
              <span>&bull;</span>
              <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {post.readTime}</span>
            </div>
          </div>

          {/* Banner Hero */}
          <div className="h-64 sm:h-96 rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-850 shadow relative bg-slate-150">
            <img
              src={`https://picsum.photos/seed/${post.id}/800/600`}
              alt={post.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Render parsed blog copy */}
          <div className="prose dark:prose-invert max-w-none pt-4">
            {renderContent(post.content)}
          </div>

          {/* Likes & Sharing Footer bar */}
          <div className="py-4 border-y border-slate-150 dark:border-slate-850 flex items-center justify-between gap-4">
            {/* Like */}
            <button
              onClick={handleLike}
              className={`px-4 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                liked
                  ? 'bg-rose-50 border-rose-200 text-rose-500 dark:bg-rose-950/20 dark:border-rose-900/30'
                  : 'border-slate-150 dark:border-slate-800 text-slate-500'
              }`}
            >
              <Heart className={`w-4 h-4 ${liked ? 'fill-rose-500 text-rose-500' : ''}`} />
              <span>{likes} Appreciations</span>
            </button>

            {/* Shares */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400 font-mono hidden sm:inline">Share:</span>
              <button
                onClick={handleCopyLink}
                className="p-2 rounded-lg border border-slate-150 dark:border-slate-800 text-slate-500 hover:text-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors cursor-pointer"
                title="Copy Link"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
              </button>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg border border-slate-150 dark:border-slate-800 text-slate-500 hover:text-blue-600 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
                title="Share on LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg border border-slate-150 dark:border-slate-800 text-slate-500 hover:text-sky-500 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
                title="Share on Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Author info card */}
          <div className="p-6 rounded-2xl border border-slate-150 dark:border-slate-850 bg-slate-50/40 dark:bg-slate-900/10 flex items-center gap-4 text-left">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              referrerPolicy="no-referrer"
              className="w-14 h-14 rounded-full object-cover shadow border border-slate-200 dark:border-slate-850"
            />
            <div>
              <span className="block text-[9px] font-bold font-mono tracking-wider text-slate-400 uppercase">PUBLISHED BY</span>
              <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">{post.author.name}</h4>
              <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                Senior UI/UX designer specialized in pixel auto-layouts, atomic systems, and cognitive-load audits.
              </p>
            </div>
          </div>

          {/* Comments Section */}
          <div className="space-y-6 pt-6 text-left">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50 flex items-center gap-1.5">
              <MessageSquare className="w-5 h-5 text-blue-600" /> Comments ({comments.length})
            </h3>

            {/* Comment List */}
            <div className="space-y-4">
              {comments.map((com, idx) => (
                <div key={idx} className="p-4 rounded-xl border border-slate-150 dark:border-slate-850 bg-white dark:bg-slate-900/10 text-xs sm:text-sm">
                  <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-1">
                    <span className="font-bold text-slate-700 dark:text-slate-200">{com.name}</span>
                    <span>{com.date}</span>
                  </div>
                  <p className="text-slate-500 dark:text-slate-400 leading-relaxed italic">&quot;{com.text}&quot;</p>
                </div>
              ))}
            </div>

            {/* Comment Form */}
            <form onSubmit={handleCommentSubmit} className="space-y-4 pt-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">Join the Discussion</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  value={commentName}
                  onChange={(e) => setCommentName(e.target.value)}
                  placeholder="Your Name"
                  required
                  className="w-full px-4 py-2.5 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400"
                />
              </div>
              <textarea
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Share your thoughts or questions..."
                rows={4}
                required
                className="w-full px-4 py-2.5 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400"
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-semibold shadow inline-flex items-center gap-1.5 cursor-pointer"
              >
                Post Comment <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

        </article>

        {/* Sidebar Table of Contents / Related Articles Column */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Table of contents */}
          <div className="p-5 rounded-2xl border border-slate-150 dark:border-slate-850 bg-white dark:bg-slate-900/20 text-left space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider font-mono text-slate-400">Article Outline</h3>
            <div className="space-y-2 text-xs">
              {post.content
                .split('\n')
                .filter((line) => line.startsWith('### '))
                .map((line, idx) => {
                  const label = line.replace('### ', '');
                  return (
                    <div key={idx} className="flex items-center gap-2 text-slate-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
                      <span className="truncate">{label}</span>
                    </div>
                  );
                })}
            </div>
          </div>

          {/* Related Articles */}
          <div className="p-5 rounded-2xl border border-slate-150 dark:border-slate-850 bg-white dark:bg-slate-900/20 text-left space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider font-mono text-slate-400">Related Articles</h3>
            <div className="space-y-3">
              {relatedPosts.map((r) => (
                <Link
                  key={r.id}
                  href={`/blog/${r.id}`}
                  className="block p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-850/50 group"
                >
                  <span className="text-[10px] text-slate-450 font-mono block">{r.category}</span>
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors line-clamp-1">
                    {r.title}
                  </h4>
                </Link>
              ))}
            </div>
          </div>

          {/* Newsletter Box */}
          <div className="p-5 rounded-2xl bg-gradient-to-tr from-slate-900 to-slate-950 border border-slate-800 text-slate-100 text-left space-y-4">
            <div className="w-8 h-8 rounded-lg bg-blue-600/20 text-sky-400 flex items-center justify-center">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-sm font-bold font-display">Substack Digests</h4>
              <p className="text-[11px] text-slate-400 leading-relaxed mt-1">
                Receive weekly layout secrets, auto-layout guides, and custom Figma token packs free.
              </p>
            </div>
            <Link
              href="/"
              className="w-full py-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-white font-bold text-xs block text-center shadow"
            >
              Join Substack Digest
            </Link>
          </div>

        </div>

      </div>

    </div>
  );
}
