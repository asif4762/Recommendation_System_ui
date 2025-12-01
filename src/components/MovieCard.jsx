import React from 'react';

export default function MovieCard({ movie }) {
  return (
    <div className="group relative overflow-hidden rounded-lg bg-white/5 backdrop-blur-sm border border-white/10 hover:border-pink-500/50 transition-all duration-300 hover:transform hover:scale-105">
      <div className="aspect-[2/3] overflow-hidden">
        <img
          src={movie.image}
          alt={movie.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/500x750?text=No+Image';
          }}
        />
      </div>
      <div className="p-4">
        <h4 className="font-semibold text-white text-sm mb-1 line-clamp-2">
          {movie.title}
        </h4>
        <p className="text-gray-400 text-xs">{movie.year}</p>
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </div>
  );
}