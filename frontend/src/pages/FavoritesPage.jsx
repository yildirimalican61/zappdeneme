import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import MovieCard from '../components/MovieCard';
import { Heart } from 'lucide-react';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const FavoritesPage = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      toast.error('Favorileri görüntülemek için giriş yapmalısınız');
      navigate('/auth');
      return;
    }

    try {
      const response = await axios.get(`${API}/favorites`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setFavorites(response.data);
    } catch (error) {
      console.error('Error loading favorites:', error);
      if (error.response?.status === 401) {
        toast.error('Oturum süreniz dolmuş. Lütfen tekrar giriş yapın.');
        navigate('/auth');
      } else {
        toast.error('Favoriler yüklenirken bir hata oluştu');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFromFavorites = async (contentId) => {
    const token = localStorage.getItem('token');
    try {
      await axios.delete(`${API}/favorites/${contentId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setFavorites(favorites.filter(f => f.id !== contentId));
      toast.success('Favorilerden kaldırıldı');
    } catch (error) {
      console.error('Error removing from favorites:', error);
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
            Favorilerim
          </h1>
          <p className="text-lg text-zinc-400">
            Beğendiğiniz içerikler
          </p>
        </div>

        {/* Content */}
        {favorites.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {favorites.map((content) => (
              <MovieCard
                key={content.id}
                content={content}
                onAddToFavorites={handleRemoveFromFavorites}
                isFavorite={true}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-zinc-900/50 mb-4">
              <Heart className="w-10 h-10 text-zinc-600" />
            </div>
            <h3 className="font-heading font-semibold text-xl text-white mb-2">
              Henüz Favori Eklemediniz
            </h3>
            <p className="text-zinc-400">
              Beğendiğiniz içerikleri favorilerinize ekleyin
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FavoritesPage;