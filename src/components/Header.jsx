import React from 'react';
import { Film } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-black/30 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Film className="w-8 h-8 text-pink-400" />
            <h1 className="text-2xl font-bold text-white">CineMatch AI</h1>
          </div>
          <nav className="flex items-center gap-6">
            <a href="#home" className="text-gray-300 hover:text-white transition">
              Home
            </a>
            <a href="#about" className="text-gray-300 hover:text-white transition">
              About
            </a>
            <a href="#api" className="text-gray-300 hover:text-white transition">
              API
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}