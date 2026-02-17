
import React from 'react';

const DisclaimerBanner: React.FC = () => {
  return (
    <div className="bg-red-50 border-y border-red-100 py-3">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-red-800 text-xs md:text-sm font-medium">
          <i className="fas fa-triangle-exclamation mr-2"></i>
          IMPORTANT: This is a private educational guidance platform and NOT the official website of Lovely Professional University (LPU).
        </p>
      </div>
    </div>
  );
};

export default DisclaimerBanner;
