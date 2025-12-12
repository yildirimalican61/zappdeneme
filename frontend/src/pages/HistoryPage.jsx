import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Clock } from 'lucide-react';
import { toast } from 'sonner';
import { Link } from 'react-router-dom';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const HistoryPage = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      toast.error('İzleme geçmişini görüntülemek için giriş yapmalısınız');
      navigate('/auth');
      return;
    }

    try {
      const response = await axios.get(`${API}/watch-history`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setHistory(response.data);
    } catch (error) {
      console.error('Error loading history:', error);
      if (error.response?.status === 401) {
        toast.error('Oturum süreniz dolmuş. Lütfen tekrar giriş yapın.');
        navigate('/auth');
      } else {
        toast.error('Geçmiş yüklenirken bir hata oluştu');
      }
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('tr-TR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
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
            İzleme Geçmişi
          </h1>
          <p className="text-lg text-zinc-400">
            Son izlediğiniz içerikler
          </p>
        </div>

        {/* Content */}
        {history.length > 0 ? (
          <div className="space-y-4">
            {history.map((item, index) => (
              <Link
                key={index}
                to={`/content/${item.content.id}`}
                data-testid={`history-item-${item.content.id}`}
                className="block group"
              >
                <div className="flex gap-4 p-4 rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10 hover:border-primary/50 transition-all">
                  {/* Poster */}
                  <div className="flex-shrink-0 w-24 h-36 rounded-xl overflow-hidden">
                    <img
                      src={item.content.poster_url}
                      alt={item.content.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-heading font-semibold text-xl text-white mb-2 group-hover:text-primary transition-colors">
                        {item.content.title}
                      </h3>
                      <p className="text-sm text-zinc-400 line-clamp-2 mb-3">
                        {item.content.description}
                      </p>
                      <div className="flex items-center gap-3 text-xs text-zinc-500">
                        <span className="px-2 py-1 rounded bg-white/5 uppercase tracking-wider">
                          {item.content.type === 'movie' ? 'Film' : 'Dizi'}
                        </span>
                        <span>•</span>
                        <span>{item.content.year}</span>
                        <span>•</span>
                        <span>⭐ {item.content.rating}</span>
                      </div>
                    </div>

                    {/* Watch Date */}
                    <div className="flex items-center gap-2 text-sm text-zinc-500 mt-2">
                      <Clock className="w-4 h-4" />
                      <span>İzlendi: {formatDate(item.watched_at)}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-zinc-900/50 mb-4">
              <Clock className="w-10 h-10 text-zinc-600" />
            </div>
            <h3 className="font-heading font-semibold text-xl text-white mb-2">
              Henüz İzleme Geçmişiniz Yok
            </h3>
            <p className="text-zinc-400">
              İzlediğiniz içerikler burada görünecek
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HistoryPage;