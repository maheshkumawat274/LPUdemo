
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import AIChat from './components/AIChat';
import Hero from './components/Hero';
import DisclaimerBanner from './components/DisclaimerBanner';
import Features from './components/Features';
import ExamPattern from './components/ExamPattern';
import Scholarship from './components/Scholarship';
import Blog from './components/Blog';
import BlogLanding from './components/BlogLanding';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { BlogItem } from './types';
import WhatsAppButton from './components/AIChat';

const App: React.FC = () => {
  const [selectedPost, setSelectedPost] = useState<BlogItem | null>(null);

  // Scroll to top when post changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [selectedPost]);

  const handlePostClick = (post: BlogItem) => {
    setSelectedPost(post);
  };

  const handleBackToHome = () => {
    setSelectedPost(null);
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <WhatsAppButton />
      
      <main>
        {selectedPost ? (
          <BlogLanding post={selectedPost} onBack={handleBackToHome} />
        ) : (
          <>
            <Hero />
            <DisclaimerBanner />
            <Features />
            <ExamPattern />
            <Scholarship />
            <Blog onPostClick={handlePostClick} />
            <FAQ />
            <Contact />
          </>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default App;
