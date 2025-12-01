import React from 'react';
import { TrendingUp } from 'lucide-react';
import MovieCard from './MovieCard';

export default function RecommendationGrid({ recommendations }) {
  if (recommendations.length === 0) {
    return null;
  }

  return (
    <div className="mb-16">
      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
        <TrendingUp className="w-6 h-6 text-pink-400" />
        Recommended For You
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {recommendations.map((movie, index) => (
          <MovieCard key={index} movie={movie} />
        ))}
      </div>
    </div>
  );
}