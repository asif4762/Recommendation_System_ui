const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://recommendation-system-n8hr.onrender.com';

export const getMovieRecommendations = async (movieName) => {
  const response = await fetch(
    `${API_BASE_URL}/recommend/?movie=${encodeURIComponent(movieName)}`
  );
  
  if (!response.ok) {
    throw new Error('Failed to fetch recommendations');
  }
  
  const data = await response.json();
  
  // Transform the API response to match our format
  // API returns: { recommended_movies: [...], posters: [...] }
  const formattedRecommendations = data.recommended_movies.map((title, index) => ({
    title: title,
    image: data.posters[index] || 'https://via.placeholder.com/500x750?text=No+Image',
  }));
  
  return formattedRecommendations;
};