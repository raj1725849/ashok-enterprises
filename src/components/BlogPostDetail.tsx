/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, Calendar, User, Clock } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { BlogPost } from "../data/defaults";

interface BlogPostDetailProps {
  posts: BlogPost[];
}

export default function BlogPostDetail({ posts }: BlogPostDetailProps) {
  const { slug } = useParams<{ slug: string }>();
  const post = posts.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!post) {
    return (
      <div className="min-h-screen bg-brand-darkest flex flex-col items-center justify-center p-6 text-center">
        <h1 className="font-serif text-4xl text-brand-off-white mb-6">Article Not Found</h1>
        <Link 
          to="/" 
          className="text-brand-light-green hover:underline flex items-center gap-2 font-bold uppercase tracking-widest text-xs"
        >
          <ArrowLeft size={16} /> Back to Home
        </Link>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-brand-darkest min-h-screen pt-32 pb-20"
    >
      <div className="max-w-4xl mx-auto px-6">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-brand-light-green hover:text-white transition-colors font-bold uppercase tracking-widest text-[10px] mb-12"
        >
          <ArrowLeft size={14} /> Back to Insights
        </Link>

        {/* Header */}
        <header className="mb-12">
          <div className="flex flex-wrap items-center gap-4 md:gap-6 text-[10px] md:text-[11px] text-brand-medium uppercase tracking-widest font-bold mb-6">
            <div className="flex items-center gap-2">
              <Calendar size={13} className="text-brand-light-green" />
              {new Date(post.publishedAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
            </div>
            <div className="flex items-center gap-2">
              <User size={13} className="text-brand-light-green" />
              Ashok Enterprises
            </div>
            <div className="flex items-center gap-2">
              <Clock size={13} className="text-brand-light-green" />
              5 Min Read
            </div>
          </div>

          <h1 className="font-serif text-[32px] md:text-[46px] lg:text-6xl text-brand-off-white leading-tight mb-8">
            {post.title}
          </h1>

          <div className="w-20 h-1 bg-brand-light-green mb-8"></div>
          
          <p className="text-lg md:text-xl text-brand-light-green/80 leading-relaxed italic border-l-4 border-brand-medium pl-6 py-2">
            {post.metaDescription}
          </p>
        </header>

        {/* Hero Image */}
        <div className="relative h-[250px] sm:h-[350px] md:h-[500px] rounded-brand overflow-hidden mb-16 shadow-2xl">
          <img 
            src={post.coverImage} 
            alt={post.title} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Article Body */}
        <article className="prose prose-invert prose-brand max-w-none">
          <div className="markdown-body text-brand-off-white/90 leading-[1.8] text-base md:text-lg space-y-8 overflow-hidden">
            <ReactMarkdown>{post.content}</ReactMarkdown>
          </div>
        </article>

        {/* Footer */}
        <footer className="mt-20 pt-12 border-t border-brand-medium/20">
          <div className="bg-brand-dark p-8 md:p-10 rounded-brand flex flex-col md:flex-row items-center gap-8 justify-between text-center md:text-left">
            <div>
              <h4 className="font-serif text-2xl text-brand-off-white mb-2">Interested in these updates?</h4>
              <p className="text-brand-medium text-sm capitalize">Stay informed with the latest real estate trends in Bengaluru.</p>
            </div>
            <Link 
              to="/" 
              className="w-full md:w-auto bg-brand-light-green text-brand-darkest px-8 py-4 rounded-sm font-bold uppercase tracking-widest text-xs hover:brightness-110 transition-all text-center"
            >
              Contact Consultant
            </Link>
          </div>
        </footer>
      </div>
    </motion.div>
  );
}
