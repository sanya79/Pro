import React, { useEffect, useState } from "react";
import { Download } from "lucide-react";

export default function Home() {
  const [memes, setMemes] = useState([]);
  const [search, setSearch] = useState("");

  // Fetch memes from Imgflip API
  useEffect(() => {
    const fetchMemes = async () => {
      try {
        const res = await fetch("https://api.imgflip.com/get_memes");
        const data = await res.json();
        setMemes(data.data.memes || []);
      } catch (err) {
        console.error("Error fetching memes:", err);
      }
    };
    fetchMemes();
  }, []);

  // Filter memes by search term
  const filteredMemes = memes.filter((meme) =>
    meme.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 via-white to-purple-50 flex flex-col items-center p-6">
      {/* Header */}
      <header className="w-full max-w-6xl text-center mb-6">
        <h1 className="text-4xl sm:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-700 to-purple-600">
          Meme Explorer
        </h1>
        <p className="text-gray-600 mt-2">Browse and search a large collection of memes — fast and fun.</p>
      </header>

      {/* Search */}
      <div className="w-full max-w-3xl mb-8">
        <div className="relative bg-white rounded-full shadow-md border border-gray-100 px-4 py-2">
          <input
            type="text"
            placeholder="Search your meme..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full text-lg bg-transparent outline-none"
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 bg-black text-white w-8 h-8 rounded flex items-center justify-center">🔍</span>
        </div>
      </div>

      {/* Results panel */}
      <div className="w-full max-w-7xl">
        <div className="bg-white/70 backdrop-blur-sm rounded-xl p-5 shadow-sm border border-gray-100 mb-4">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-700">Results</div>
            <div className="text-sm">
              <span className="inline-block bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full font-medium">{filteredMemes.length}</span>
            </div>
          </div>
        </div>

        {/* Meme Grid */}
        <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {filteredMemes.length > 0 ? (
            filteredMemes.map((meme) => (
              <div key={meme.id} className="group">
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-transform duration-200 transform hover:-translate-y-1 border border-gray-100">
                  <div className="aspect-square flex items-center justify-center p-3 bg-gradient-to-br from-white to-gray-50">
                    <img src={meme.url} alt={meme.name} className="w-8 h-8 sm:w-10 md:w-12 object-contain" />
                  </div>
                  <div className="p-3 text-center text-gray-800 font-medium text-sm truncate">{meme.name}</div>
                </div>
              </div>
            ))
          ) : (
            <p className="col-span-full text-gray-500 text-center">
              {memes.length === 0 ? "Loading memes..." : "No memes found. Try another search!"}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
