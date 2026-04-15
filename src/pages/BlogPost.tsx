import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, User, ArrowLeft } from 'lucide-react';
import { blogPosts } from '../data/blogPosts';

export default function BlogPost() {
  const { id } = useParams<{ id: string }>();
  const post = blogPosts.find(p => p.id === id);

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="text-4xl font-bold mb-4">Post Not Found</h1>
        <p className="text-gray-400 mb-8">The blog post you're looking for doesn't exist.</p>
        <Link to="/blog" className="text-brand-primary hover:underline font-bold">
          &larr; Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link to="/blog" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8">
        <ArrowLeft className="w-4 h-4" /> Back to Blog
      </Link>
      
      <div className="mb-8">
        <span className="bg-brand-primary text-black text-xs font-bold px-3 py-1 rounded-full mb-4 inline-block">
          {post.category}
        </span>
        <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">{post.title}</h1>
        
        <div className="flex items-center gap-6 text-sm text-gray-400">
          <span className="flex items-center gap-2"><Calendar className="w-4 h-4" /> {post.date}</span>
          <span className="flex items-center gap-2"><User className="w-4 h-4" /> {post.author}</span>
        </div>
      </div>

      <div className="aspect-[21/9] rounded-2xl overflow-hidden mb-12">
        <img 
          src={post.image} 
          alt={post.title}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      <div 
        className="prose prose-invert prose-lg max-w-none prose-headings:text-white prose-a:text-brand-primary hover:prose-a:text-white"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
    </article>
  );
}
