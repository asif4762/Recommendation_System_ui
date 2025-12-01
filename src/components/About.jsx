import React from 'react';

export default function About() {
  return (
    <section id="about" className="bg-black/30 backdrop-blur-md py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-3xl font-bold text-white mb-8 text-center">How It Works</h3>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div className="w-12 h-12 bg-pink-500/20 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl font-bold text-pink-400">1</span>
            </div>
            <h4 className="text-xl font-semibold text-white mb-2">Enter a Movie</h4>
            <p className="text-gray-300">Type in the name of a movie you enjoyed watching</p>
          </div>
          <div className="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl font-bold text-purple-400">2</span>
            </div>
            <h4 className="text-xl font-semibold text-white mb-2">AI Analysis</h4>
            <p className="text-gray-300">Our ML model analyzes patterns and similarities</p>
          </div>
          <div className="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div className="w-12 h-12 bg-indigo-500/20 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl font-bold text-indigo-400">3</span>
            </div>
            <h4 className="text-xl font-semibold text-white mb-2">Get Recommendations</h4>
            <p className="text-gray-300">Receive 5 personalized movie suggestions</p>
          </div>
        </div>
      </div>
    </section>
  );
}