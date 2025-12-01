import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import SearchBar from './components/SearchBar';
import RecommendationGrid from './components/RecommendationGrid';
import About from './components/About';
import ApiDocs from './components/ApiDocs';
import Footer from './components/Footer';
import { getMovieRecommendations } from './services/api';

export default function App() {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (movieName) => {
    setLoading(true);
    setError('');
    
    try {
      const data = await getMovieRecommendations(movieName);
      setRecommendations(data);
    } catch (err) {
      setError('Failed to get recommendations. Please check the movie name and try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-pink-900">
      <Header />
      
      <section id="home" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Hero />
        
        <div className="max-w-3xl mx-auto">
          <SearchBar onSearch={handleSearch} loading={loading} />
          
          {error && (
            <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-4 mb-8">
              <p className="text-red-200">{error}</p>
            </div>
          )}
          
          <RecommendationGrid recommendations={recommendations} />
        </div>
      </section>
      
      <About />
      <ApiDocs />
      <Footer />
    </div>
  );
}