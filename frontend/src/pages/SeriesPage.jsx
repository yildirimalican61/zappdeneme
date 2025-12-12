import { useState, useEffect } from 'react';
import axios from 'axios';
import MovieCard from '../components/MovieCard';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const SeriesPage = () => {
  const [series, setSeries] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
    loadFavorites();
  }, []);

  const loadData = async () => {
    try {
      const response = await axios.get(`${API}/contents`);
      const seriesOnly = response.data.filter(c => c.type === 'series');
      // Sort by trending score
      seriesOnly.sort((a, b) => b.trending_score - a.trending_score);
      setSeries(seriesOnly);
    } catch (error) {
      console.error('Error loading series:', error);
      toast.error('Diziler yüklenirken bir hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  const loadFavorites = async () => {
    const token = localStorage.getItem('token');
    if (!token) return;

    try {
      const response = await axios.get(`${API}/favorites`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setFavorites(response.data.map(c => c.id));
    } catch (error) {
      console.error('Error loading favorites:', error);
    }
  };

  const handleAddToFavorites = async (contentId) => {
    const token = localStorage.getItem('token');
    if (!token) {
      toast.error('Favorilere eklemek için giriş yapmalısınız');
      return;
    }

    try {
      if (favorites.includes(contentId)) {
        await axios.delete(`${API}/favorites/${contentId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setFavorites(favorites.filter(id => id !== contentId));
        toast.success('Favorilerden kaldırıldı');
      } else {
        await axios.post(`${API}/favorites/${contentId}`, {}, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setFavorites([...favorites, contentId]);
        toast.success('Favorilere eklendi');
      }
    } catch (error) {
      console.error('Error updating favorites:', error);
      toast.error('Bir hata oluştu');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-32 md:pb-16">
      <div className="container mx-auto px-6 md:px-12 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="font-heading font-bold text-4xl md:text-5xl text-white mb-4 tracking-tight">
            Diziler
          </h1>
          <p className="text-lg text-zinc-400">
            Tüm platformlardan {series.length} dizi
          </p>
        </div>

        {/* Series Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {series.map((show) => (
            <MovieCard
              key={show.id}
              content={show}
              onAddToFavorites={handleAddToFavorites}
              isFavorite={favorites.includes(show.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SeriesPage;