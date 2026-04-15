import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, ChevronRight } from 'lucide-react';
import { blogPosts } from '../data/blogPosts';

export default function Blog() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">Voopoo Vapes Blog</h1>
        <p className="text-xl text-gray-400">Guides, reviews, and safety information for the vaping community.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.map((post) => (
          <article key={post.id} className="glass-card flex flex-col overflow-hidden group">
            <div className="relative aspect-[3/2] overflow-hidden">
              <span className="absolute top-4 left-4 bg-brand-primary text-black text-xs font-bold px-3 py-1 rounded-full z-10">
                {post.category}
              </span>
              <img 
                src={post.image} 
                alt={post.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-6 flex flex-col flex-1">
              <div className="flex items-center gap-4 text-xs text-gray-400 mb-3">
                <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date}</span>
                <span className="flex items-center gap-1"><User className="w-3 h-3" /> {post.author}</span>
              </div>
              <h2 className="text-xl font-bold mb-3 group-hover:text-brand-primary transition-colors line-clamp-2">
                {post.title}
              </h2>
              <p className="text-gray-400 text-sm mb-6 line-clamp-3 flex-1">
                {post.excerpt}
              </p>
              <Link to={`/blog/${post.id}`} className="flex items-center gap-1 text-brand-primary font-bold text-sm hover:text-white transition-colors mt-auto">
                Read Article <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
