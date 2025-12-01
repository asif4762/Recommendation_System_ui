import React from 'react';
import { Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <div className="text-center mb-12">
      <div className="flex items-center justify-center gap-2 mb-4">
        <Sparkles className="w-6 h-6 text-yellow-400" />
        <span className="text-yellow-400 font-semibold">Powered by Machine Learning</span>
      </div>
      <h2 className="text-5xl font-bold text-white mb-4">
        Discover Your Next Favorite Movie
      </h2>
      <p className="text-xl text-gray-300 max-w-2xl mx-auto">
        Our advanced ML algorithm analyzes thousands of movies to bring you personalized recommendations
      </p>
    </div>
  );
}