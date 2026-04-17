/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { ArrowRight, Calendar, User } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { BlogPost } from "../data/defaults";

interface BlogProps {
  posts: BlogPost[];
}

export default function Blog({ posts }: BlogProps) {
  const publishedPosts = posts.filter(post => post.published);

  if (publishedPosts.length === 0) return null;

  return (
    <section id="blog" className="bg-brand-darkest py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 md:mb-24">
          <span className="text-brand-light-green text-[11px] font-bold uppercase tracking-[2px] mb-4 block">
            INSIGHTS & UPDATES
          </span>
          <h2 className="font-serif text-3xl md:text-[38px] leading-tight text-brand-off-white">
            From Our Blog
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {publishedPosts.map((post, index) => (
            <Link 
              to={`/blog/${post.slug}`} 
              key={post.id}
            >
              <motion.article 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="group cursor-pointer"
              >
                <div className="relative h-64 md:h-80 overflow-hidden rounded-brand mb-6">
                  <img 
                    src={post.coverImage} 
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-brand-darkest/20 group-hover:bg-brand-darkest/10 transition-colors" />
                  <div className="absolute top-6 left-6 bg-brand-light-green text-brand-darkest text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-sm shadow-xl">
                    Real Estate
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-6 text-[11px] text-brand-medium uppercase tracking-widest font-bold">
                    <div className="flex items-center gap-2">
                      <Calendar size={14} className="text-brand-light-green" />
                      {new Date(post.publishedAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </div>
                    <div className="flex items-center gap-2">
                      <User size={14} className="text-brand-light-green" />
                      Ashok Enterprises
                    </div>
                  </div>

                  <h3 className="font-serif text-2xl text-brand-off-white group-hover:text-brand-light-green transition-colors leading-tight">
                    {post.title}
                  </h3>
                  
                  <p className="text-brand-light-green/70 text-sm leading-relaxed line-clamp-2">
                    {post.metaDescription}
                  </p>

                  <div className="pt-4 flex items-center gap-2 text-brand-off-white text-xs font-bold uppercase tracking-[2px] group-hover:gap-4 transition-all">
                    Read Article <ArrowRight size={16} className="text-brand-light-green" />
                  </div>
                </div>
              </motion.article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
