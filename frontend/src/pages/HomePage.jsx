import { useState, useEffect } from 'react';
import axios from 'axios';
import Hero from '../components/Hero';
import MovieCard from '../components/MovieCard';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const HomePage = () => {
  const [topMovies, setTopMovies] = useState([]);
  const [topSeries, setTopSeries] = useState([]);
  const [comedyMovies, setComedyMovies] = useState([]);
  const [scifiMovies, setScifiMovies] = useState([]);
  const [newContent, setNewContent] = useState([]);
  const [heroContent, setHeroContent] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
    loadFavorites();
  }, []);

  const loadData = async () => {
    try {
      const [topMoviesRes, topSeriesRes, comedyRes, scifiRes, newRes] = await Promise.all([
        axios.get(`${API}/contents/top?type=movie&limit=10`),
        axios.get(`${API}/contents/top?type=series&limit=10`),
        axios.get(`${API}/contents?genre=Komedi`),
        axios.get(`${API}/contents?genre=Bilim Kurgu`),
        axios.get(`${API}/contents/new`),
      ]);

      setTopMovies(topMoviesRes.data);
      setTopSeries(topSeriesRes.data);
      setComedyMovies(comedyRes.data.filter(c => c.type === 'movie').slice(0, 10));
      setScifiMovies(scifiRes.data.filter(c => c.type === 'movie').slice(0, 10));
      setNewContent(newRes.data);
      
      // Hero content - top 5 trending
      const allContent = await axios.get(`${API}/contents/top?limit=5`);
      setHeroContent(allContent.data);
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

  const scrollContainer = (id, direction) => {
    const container = document.getElementById(id);
    if (container) {
      const scrollAmount = direction === 'left' ? -400 : 400;
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const ContentRow = ({ title, contents, id }) => (
    <div data-testid={`content-row-${id}`} className="mb-16">
      <div className="flex items-center justify-between mb-6 px-6 md:px-12">
        <h2 className="font-heading font-semibold text-2xl md:text-3xl text-white">
          {title}
        </h2>
        <div className="flex items-center gap-2">
          <button
            onClick={() => scrollContainer(id, 'left')}
            className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-white" strokeWidth={2} />
          </button>
          <button
            onClick={() => scrollContainer(id, 'right')}
            className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-white" strokeWidth={2} />
          </button>
        </div>
      </div>
      
      <div
        id={id}
        className="flex gap-4 overflow-x-auto scrollbar-hide px-6 md:px-12 pb-4"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {contents.map((content) => (
          <div key={content.id} className="flex-shrink-0 w-48">
            <MovieCard
              content={content}
              onAddToFavorites={handleAddToFavorites}
              isFavorite={favorites.includes(content.id)}
            />
          </div>
        ))}
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Hero contents={heroContent} />
      
      <div className="pb-32 md:pb-16 space-y-8">
        <ContentRow title="🏆 Top 10 Filmler" contents={topMovies} id="top-movies" />
        <ContentRow title="📺 Top 10 Diziler" contents={topSeries} id="top-series" />
        <ContentRow title="😄 En İyi Komedi Filmleri" contents={comedyMovies} id="comedy" />
        <ContentRow title="🚀 En İyi Bilim Kurgu" contents={scifiMovies} id="scifi" />
        <ContentRow title="✨ Yeni Eklenenler" contents={newContent} id="new" />
      </div>
    </div>
  );
};

export default HomePage;