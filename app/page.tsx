'use client';

import { useState, useEffect } from 'react';
import { HotTake } from '@/lib/supabase';

export default function Home() {
  const [hotTakes, setHotTakes] = useState<HotTake[]>([]);
  const [newTake, setNewTake] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchHotTakes();
  }, []);

  const fetchHotTakes = async () => {
    try {
      const response = await fetch('/api/hot-takes');
      const data = await response.json();
      setHotTakes(data);
    } catch (error) {
      console.error('Error fetching hot takes:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTake.trim()) return;

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/hot-takes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: newTake }),
      });

      if (response.ok) {
        setNewTake('');
        fetchHotTakes();
      }
    } catch (error) {
      console.error('Error submitting hot take:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVote = async (hotTakeId: string, voteType: 'like' | 'dislike') => {
    try {
      await fetch('/api/votes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ hotTakeId, voteType }),
      });
      fetchHotTakes();
    } catch (error) {
      console.error('Error voting:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-3">
            🔥 Hot Takes Board
          </h1>
          <p className="text-gray-600 text-lg">
            Share your spiciest opinions with the world
          </p>
        </div>

        {/* Post Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border-2 border-orange-200">
          <form onSubmit={handleSubmit}>
            <label htmlFor="hot-take" className="block text-lg font-semibold text-gray-800 mb-3">
              What's your hot take?
            </label>
            <textarea
              id="hot-take"
              value={newTake}
              onChange={(e) => setNewTake(e.target.value)}
              placeholder="Example: Pineapple on pizza is actually amazing..."
              className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all resize-none text-gray-800"
              rows={4}
              maxLength={500}
              disabled={isSubmitting}
            />
            <div className="flex justify-between items-center mt-4">
              <span className="text-sm text-gray-500">
                {newTake.length}/500 characters
              </span>
              <button
                type="submit"
                disabled={isSubmitting || !newTake.trim()}
                className="px-8 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold rounded-xl hover:from-orange-600 hover:to-red-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105 active:scale-95"
              >
                {isSubmitting ? 'Posting...' : 'Post Hot Take 🔥'}
              </button>
            </div>
          </form>
        </div>

        {/* Hot Takes List */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Recent Hot Takes
          </h2>
          
          {isLoading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
              <p className="mt-4 text-gray-600">Loading hot takes...</p>
            </div>
          ) : hotTakes.length === 0 ? (
            <div className="bg-white rounded-xl shadow-md p-8 text-center">
              <p className="text-gray-500 text-lg">
                No hot takes yet. Be the first to share yours! 🌶️
              </p>
            </div>
          ) : (
            hotTakes.map((take) => (
              <div
                key={take.id}
                className="bg-white rounded-xl shadow-md p-6 border-l-4 border-orange-500 hover:shadow-lg transition-shadow"
              >
                <p className="text-gray-800 text-lg mb-4 leading-relaxed">
                  {take.content}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">
                    {new Date(take.created_at).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                  <div className="flex gap-4">
                    <button
                      onClick={() => handleVote(take.id, 'like')}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-100 hover:bg-green-200 text-green-700 font-semibold transition-all transform hover:scale-105 active:scale-95"
                    >
                      <span className="text-xl">👍</span>
                      <span>{take.likes}</span>
                    </button>
                    <button
                      onClick={() => handleVote(take.id, 'dislike')}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-100 hover:bg-red-200 text-red-700 font-semibold transition-all transform hover:scale-105 active:scale-95"
                    >
                      <span className="text-xl">👎</span>
                      <span>{take.dislikes}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
