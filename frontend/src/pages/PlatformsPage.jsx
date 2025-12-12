import { useState, useEffect } from 'react';
import axios from 'axios';
import PlatformCard from '../components/PlatformCard';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const PlatformsPage = () => {
  const [platforms, setPlatforms] = useState([]);
  const [contents, setContents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [platformsRes, contentsRes] = await Promise.all([
        axios.get(`${API}/platforms`),
        axios.get(`${API}/contents`),
      ]);

      setPlatforms(platformsRes.data);
      setContents(contentsRes.data);
    } catch (error) {
      console.error('Error loading data:', error);
      toast.error('Platformlar yüklenirken bir hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  const getContentCount = (platformId) => {
    return contents.filter(c => c.platform === platformId).length;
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
            Platformlar
          </h1>
          <p className="text-lg text-zinc-400">
            Tüm streaming platformlarını tek yerden keşfedin
          </p>
        </div>

        {/* Platforms Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {platforms.map((platform) => (
            <PlatformCard
              key={platform.id}
              platform={platform}
              contentCount={getContentCount(platform.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PlatformsPage;