
import React from 'react';
import { BLOG_POSTS } from '../constants';
import { BlogItem } from '../types';

interface BlogProps {
  onPostClick: (post: BlogItem) => void;
}

const Blog: React.FC<BlogProps> = ({ onPostClick }) => {
  return (
    <section id="blog" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Blog – LPUNEST Updates & <span className="text-orange-600">Preparation Tips</span></h2>
          <p className="text-slate-600 max-w-2xl mx-auto">Our blog section is regularly updated with useful articles for informational and educational purposes.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_POSTS.map(post => (
            <div 
              key={post.id} 
              onClick={() => onPostClick(post)}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col cursor-pointer group"
            >
              <div className="relative overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-110" 
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-orange-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">NEW</span>
                </div>
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <span className="text-xs text-slate-400 mb-2 uppercase font-semibold">{post.date}</span>
                <h3 className="text-xl font-bold mb-4 group-hover:text-orange-600 transition-colors">{post.title}</h3>
                <p className="text-slate-600 text-sm mb-6 flex-1 line-clamp-3">{post.excerpt}</p>
                <div className="flex items-center gap-2 text-orange-600 font-bold text-sm">
                  View Article <i className="fas fa-arrow-right text-[10px] transition-transform group-hover:translate-x-1"></i>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
