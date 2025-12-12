import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import MovieCard from '../components/MovieCard';
import { ExternalLink, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const PlatformDetailPage = () => {
  const { platformId } = useParams();
  const [platform, setPlatform] = useState(null);
  const [contents, setContents] = useState([]);
  const [topContent, setTopContent] = useState([]);
  const [newContent, setNewContent] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
    loadFavorites();
  }, [platformId]);

  const loadData = async () => {
    try {
      const [platformsRes, contentsRes] = await Promise.all([
        axios.get(`${API}/platforms`),
        axios.get(`${API}/contents?platform=${platformId}`),
      ]);

      const platformData = platformsRes.data.find(p => p.id === platformId);
      setPlatform(platformData);
      setContents(contentsRes.data);
      
      // Top content
      const sorted = [...contentsRes.data].sort((a, b) => b.trending_score - a.trending_score);
      setTopContent(sorted.slice(0, 10));
      
      // New content
      setNewContent(contentsRes.data.filter(c => c.is_new));
    } catch (error) {
      console.error('Error loading data:', error);
      toast.error('İçerikler yüklenirken bir hata oluştu');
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

  if (loading || !platform) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-32 md:pb-16">
      {/* Hero Section */}
      <div
        className="relative h-80 flex items-end"
        style={{
          background: `linear-gradient(to bottom, ${platform.color}20, ${platform.color}05)`,
        }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 50% 50%, ${platform.color} 0%, transparent 70%)`,
          }}
        />
        
        <div className="relative container mx-auto px-6 md:px-12 pb-12">
          <Link
            to="/"
            data-testid="back-btn"
            className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Geri Dön</span>
          </Link>
          
          <div className="flex items-center gap-6">
            <div
              className="w-24 h-24 rounded-2xl flex items-center justify-center"
              style={{
                backgroundColor: `${platform.color}20`,
                boxShadow: `0 0 60px ${platform.color}40`,
              }}
            >
              <img
                src={platform.logo_url}
                alt={platform.name}
                className="w-16 h-16 object-contain"
              />
            </div>
            
            <div>
              <h1 className="font-heading font-bold text-4xl md:text-5xl text-white mb-2">
                {platform.name}
              </h1>
              <p className="text-lg text-zinc-400 mb-4">{platform.description}</p>
              
              <a
                href={platform.website_url}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="visit-platform-btn"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary hover:bg-primary/90 text-white font-medium shadow-[0_0_20px_rgba(124,58,237,0.3)] transition-all"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Platforma Git</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Content Sections */}
      <div className="container mx-auto px-6 md:px-12 py-12 space-y-12">
        {/* Top 10 */}
        {topContent.length > 0 && (
          <div>
            <h2 className="font-heading font-semibold text-2xl md:text-3xl text-white mb-6">
              Top 10
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {topContent.map((content) => (
                <MovieCard
                  key={content.id}
                  content={content}
                  onAddToFavorites={handleAddToFavorites}
                  isFavorite={favorites.includes(content.id)}
                />
              ))}
            </div>
          </div>
        )}

        {/* Yeni İçerikler */}
        {newContent.length > 0 && (
          <div>
            <h2 className="font-heading font-semibold text-2xl md:text-3xl text-white mb-6">
              Yeni Eklenenler
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {newContent.map((content) => (
                <MovieCard
                  key={content.id}
                  content={content}
                  onAddToFavorites={handleAddToFavorites}
                  isFavorite={favorites.includes(content.id)}
                />
              ))}
            </div>
          </div>
        )}

        {/* Tüm İçerikler */}
        <div>
          <h2 className="font-heading font-semibold text-2xl md:text-3xl text-white mb-6">
            Tüm İçerikler ({contents.length})
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {contents.map((content) => (
              <MovieCard
                key={content.id}
                content={content}
                onAddToFavorites={handleAddToFavorites}
                isFavorite={favorites.includes(content.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlatformDetailPage;