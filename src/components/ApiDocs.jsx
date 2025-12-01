import React from 'react';

export default function ApiDocs() {
  return (
    <section id="api" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h3 className="text-3xl font-bold text-white mb-8 text-center">API Documentation</h3>
      <div className="bg-black/30 backdrop-blur-md rounded-lg p-8 border border-white/10">
        <h4 className="text-xl font-semibold text-white mb-4">Endpoint</h4>
        <code className="block bg-black/50 text-green-400 p-4 rounded mb-6 overflow-x-auto">
          GET https://recommendation-system-n8hr.onrender.com/recommend/?movie=MOVIE_NAME
        </code>
        
        <h4 className="text-xl font-semibold text-white mb-4">Example Request</h4>
        <pre className="bg-black/50 text-gray-300 p-4 rounded mb-6 overflow-x-auto">
{`GET https://recommendation-system-n8hr.onrender.com/recommend/?movie=Avatar`}
        </pre>
        
        <h4 className="text-xl font-semibold text-white mb-4">Response Format</h4>
        <pre className="bg-black/50 text-gray-300 p-4 rounded overflow-x-auto">
{`[
  {
    "title": "Movie Title",
    "image": "https://image-url.jpg",
    "year": "2024"
  },
  ...
]`}
        </pre>
        
        <h4 className="text-xl font-semibold text-white mt-6 mb-4">Usage Example (JavaScript)</h4>
        <pre className="bg-black/50 text-gray-300 p-4 rounded overflow-x-auto">
{`const movieName = "Avatar";
const response = await fetch(
  \`https://recommendation-system-n8hr.onrender.com/recommend/?movie=\${movieName}\`
);
const recommendations = await response.json();
console.log(recommendations);`}
        </pre>
      </div>
    </section>
  );
}