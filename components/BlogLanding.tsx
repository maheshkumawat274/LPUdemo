
import React from 'react';
import { BlogItem } from '../types';

interface BlogLandingProps {
  post: BlogItem;
  onBack: () => void;
}

const BlogLanding: React.FC<BlogLandingProps> = ({ post, onBack }) => {
  return (
    <div className="pt-32 pb-20 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-orange-600 font-semibold mb-8 hover:text-orange-700 transition-colors"
        >
          <i className="fas fa-arrow-left"></i> Back to Home
        </button>
        
        <img 
          src={post.image} 
          alt={post.title} 
          className="w-full h-[400px] object-cover rounded-3xl shadow-lg mb-12"
        />
        
        <div className="flex items-center gap-4 text-slate-500 mb-4">
          <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-xs font-bold uppercase">Blog</span>
          <span>{post.date}</span>
        </div>
        
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-8 leading-tight">
          {post.title}
        </h1>
        
        <div className="prose prose-lg max-w-none text-slate-700 leading-relaxed space-y-6">
          <p className="text-xl font-medium text-slate-900 border-l-4 border-orange-500 pl-6 italic">
            {post.excerpt}
          </p>
          <div className="whitespace-pre-wrap">
            {post.content}
          </div>
          <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 mt-12">
            <h3 className="font-bold text-slate-900 mb-4">Important Note for Aspirants</h3>
            <p className="text-sm">
              All blog content is created only for educational and informational purposes. For official registration and application, students should always refer to the official Lovely Professional University website.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogLanding;
