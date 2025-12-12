import { useState, useEffect } from 'react';
import axios from 'axios';
import MovieCard from '../components/MovieCard';
import { Search, Filter } from 'lucide-react';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const SearchPage = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [platforms, setPlatforms] = useState([]);
  const [selectedPlatform, setSelectedPlatform] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadPlatforms();
    loadFavorites();
  }, []);

  const loadPlatforms = async () => {
    try {
      const response = await axios.get(`${API}/platforms`);
      setPlatforms(response.data);
    } catch (error) {
      console.error('Error loading platforms:', error);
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

  const handleSearch = async (searchQuery = query) => {
    if (!searchQuery.trim()) {
      setResults([]);
      return;
    }

    setLoading(true);
    try {
      const response = await axios.get(`${API}/contents/search?q=${encodeURIComponent(searchQuery)}`);
      let filtered = response.data;

      if (selectedPlatform !== 'all') {
        filtered = filtered.filter(c => c.platform === selectedPlatform);
      }

      if (selectedType !== 'all') {
        filtered = filtered.filter(c => c.type === selectedType);
      }

      setResults(filtered);
    } catch (error) {
      console.error('Error searching:', error);
      toast.error('Arama yapılırken bir hata oluştu');
    } finally {
      setLoading(false);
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

  useEffect(() => {
    const debounce = setTimeout(() => {
      if (query) {
        handleSearch();
      }
    }, 500);

    return () => clearTimeout(debounce);
  }, [query, selectedPlatform, selectedType]);

  return (
    <div className="min-h-screen bg-background pb-32 md:pb-16">
      <div className="container mx-auto px-6 md:px-12 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-heading font-bold text-4xl md:text-5xl text-white mb-4 tracking-tight">
            Ara
          </h1>
          <p className="text-lg text-zinc-400">
            Tüm platformlarda içerik arayın
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
            <input
              data-testid="search-input"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Film, dizi, yönetmen veya oyuncu ara..."
              className="w-full pl-14 pr-4 py-4 bg-zinc-900/50 border border-zinc-800 rounded-2xl text-white placeholder:text-zinc-600 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="mb-8 flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-zinc-400" />
            <span className="text-sm font-medium text-zinc-400">Filtrele:</span>
          </div>

          {/* Platform Filter */}
          <select
            data-testid="platform-filter"
            value={selectedPlatform}
            onChange={(e) => setSelectedPlatform(e.target.value)}
            className="px-4 py-2 bg-zinc-900/50 border border-zinc-800 rounded-xl text-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors"
          >
            <option value="all">Tüm Platformlar</option>
            {platforms.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>

          {/* Type Filter */}
          <select
            data-testid="type-filter"
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-4 py-2 bg-zinc-900/50 border border-zinc-800 rounded-xl text-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors"
          >
            <option value="all">Tüm Tipler</option>
            <option value="movie">Filmler</option>
            <option value="series">Diziler</option>
          </select>
        </div>

        {/* Results */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : results.length > 0 ? (
          <div>
            <div className="mb-6">
              <span className="text-zinc-400">
                <span className="font-semibold text-white">{results.length}</span> sonuç bulundu
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {results.map((content) => (
                <MovieCard
                  key={content.id}
                  content={content}
                  onAddToFavorites={handleAddToFavorites}
                  isFavorite={favorites.includes(content.id)}
                />
              ))}
            </div>
          </div>
        ) : query ? (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-zinc-900/50 mb-4">
              <Search className="w-10 h-10 text-zinc-600" />
            </div>
            <h3 className="font-heading font-semibold text-xl text-white mb-2">
              Sonuç Bulunamadı
            </h3>
            <p className="text-zinc-400">
              "{query}" için hiçbir sonuç bulunamadı
            </p>
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-zinc-900/50 mb-4">
              <Search className="w-10 h-10 text-zinc-600" />
            </div>
            <h3 className="font-heading font-semibold text-xl text-white mb-2">
              Arama Yapın
            </h3>
            <p className="text-zinc-400">
              İçerik aramak için yukarıdaki arama çubuğunu kullanın
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;