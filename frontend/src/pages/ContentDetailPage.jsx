import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import VideoPlayer from '../components/VideoPlayer';
import MovieCard from '../components/MovieCard';
import { ArrowLeft, Heart, Clock, Star } from 'lucide-react';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ContentDetailPage = () => {
  const { contentId } = useParams();
  const [content, setContent] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
    checkFavorite();
    addToWatchHistory();
  }, [contentId]);

  const loadData = async () => {
    try {
      const response = await axios.get(`${API}/contents/${contentId}`);
      setContent(response.data);
      
      // Load similar content (same platform or genre)
      const allContents = await axios.get(`${API}/contents`);
      const similarContent = allContents.data.filter(
        c => c.id !== contentId && 
        (c.platform === response.data.platform || 
         c.genre.some(g => response.data.genre.includes(g)))
      ).slice(0, 10);
      setSimilar(similarContent);
    } catch (error) {
      console.error('Error loading content:', error);
      toast.error('İçerik yüklenirken bir hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  const checkFavorite = async () => {
    const token = localStorage.getItem('token');
    if (!token) return;

    try {
      const response = await axios.get(`${API}/favorites`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setIsFavorite(response.data.some(c => c.id === contentId));
    } catch (error) {
      console.error('Error checking favorites:', error);
    }
  };

  const addToWatchHistory = async () => {
    const token = localStorage.getItem('token');
    if (!token) return;

    try {
      await axios.post(`${API}/watch-history?content_id=${contentId}`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });
    } catch (error) {
      console.error('Error adding to watch history:', error);
    }
  };

  const toggleFavorite = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      toast.error('Favorilere eklemek için giriş yapmalısınız');
      return;
    }

    try {
      if (isFavorite) {
        await axios.delete(`${API}/favorites/${contentId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setIsFavorite(false);
        toast.success('Favorilerden kaldırıldı');
      } else {
        await axios.post(`${API}/favorites/${contentId}`, {}, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setIsFavorite(true);
        toast.success('Favorilere eklendi');
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
      toast.error('Bir hata oluştu');
    }
  };

  if (loading || !content) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-32 md:pb-16">
      {/* Background */}
      <div className="fixed inset-0 opacity-20 blur-3xl pointer-events-none">
        <img
          src={content.poster_url}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative">
        {/* Header */}
        <div className="container mx-auto px-6 md:px-12 pt-8 pb-8">
          <Link
            to="/"
            data-testid="back-to-home-btn"
            className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Ana Sayfaya Dön</span>
          </Link>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-6 md:px-12 pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left: Video Player */}
            <div className="lg:col-span-2">
              <VideoPlayer videoUrl={content.video_url} poster={content.poster_url} />
            </div>

            {/* Right: Details */}
            <div className="space-y-6">
              {/* Title */}
              <div>
                <h1 className="font-heading font-bold text-3xl md:text-4xl text-white mb-2 tracking-tight">
                  {content.title}
                </h1>
                <div className="flex items-center gap-3 text-sm text-zinc-400">
                  <span className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-accent-amber" fill="currentColor" />
                    <span className="font-semibold text-white">{content.rating}</span>
                  </span>
                  <span>•</span>
                  <span>{content.year}</span>
                  <span>•</span>
                  <span>{content.duration}</span>
                </div>
              </div>

              {/* Platform Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 backdrop-blur-sm border border-primary/30">
                <span className="text-sm font-medium text-white uppercase tracking-wider">
                  {content.platform}
                </span>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3">
                <button
                  data-testid="favorite-toggle-btn"
                  onClick={toggleFavorite}
                  className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-full font-medium transition-all ${
                    isFavorite
                      ? 'bg-primary text-white shadow-[0_0_20px_rgba(124,58,237,0.3)]'
                      : 'bg-white/10 backdrop-blur-sm border border-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  <Heart
                    className="w-5 h-5"
                    fill={isFavorite ? 'currentColor' : 'none'}
                    strokeWidth={2}
                  />
                  <span>{isFavorite ? 'Favorilerimde' : 'Favorilere Ekle'}</span>
                </button>
              </div>

              {/* Description */}
              <div>
                <h3 className="font-heading font-semibold text-lg text-white mb-2">Açıklama</h3>
                <p className="text-zinc-300 leading-relaxed">{content.description}</p>
              </div>

              {/* Genres */}
              <div>
                <h3 className="font-heading font-semibold text-lg text-white mb-3">Türler</h3>
                <div className="flex flex-wrap gap-2">
                  {content.genre.map((g, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 rounded-full bg-white/5 backdrop-blur-sm text-sm text-zinc-300 border border-white/10"
                    >
                      {g}
                    </span>
                  ))}
                </div>
              </div>

              {/* Cast */}
              {content.cast && content.cast.length > 0 && (
                <div>
                  <h3 className="font-heading font-semibold text-lg text-white mb-3">Oyuncular</h3>
                  <div className="space-y-2">
                    {content.cast.map((actor, i) => (
                      <div key={i} className="text-zinc-300">
                        {actor}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Director */}
              {content.director && (
                <div>
                  <h3 className="font-heading font-semibold text-lg text-white mb-2">Yönetmen</h3>
                  <p className="text-zinc-300">{content.director}</p>
                </div>
              )}
            </div>
          </div>

          {/* Similar Content */}
          {similar.length > 0 && (
            <div className="mt-16">
              <h2 className="font-heading font-semibold text-2xl md:text-3xl text-white mb-6">
                Benzer İçerikler
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {similar.map((item) => (
                  <MovieCard key={item.id} content={item} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContentDetailPage;