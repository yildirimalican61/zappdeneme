import { Play, Info } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

const Hero = ({ contents = [] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    if (contents.length === 0) return;
    
    const interval = setInterval(() => {
      setImageLoaded(false);
      setCurrentIndex((prev) => (prev + 1) % contents.length);
    }, 8000);

    return () => clearInterval(interval);
  }, [contents]);

  if (contents.length === 0) return null;

  const featured = contents[currentIndex];

  return (
    <div data-testid="hero-section" className="relative w-full h-[85vh] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={featured.poster_url}
          alt={featured.title}
          className={`w-full h-full object-cover transition-all duration-1000 ${
            imageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
          }`}
          onLoad={() => setImageLoaded(true)}
        />
        
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative h-full flex items-end pb-24 md:pb-32">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-2xl space-y-6">
            {/* Platform Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 backdrop-blur-sm border border-primary/30">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm font-medium text-white uppercase tracking-wider">
                {featured.platform}
              </span>
            </div>

            {/* Title */}
            <h1 className="font-heading font-bold text-5xl md:text-7xl text-white tracking-tighter leading-none">
              {featured.title}
            </h1>

            {/* Meta */}
            <div className="flex items-center gap-4 text-sm text-zinc-300">
              <span className="flex items-center gap-1">
                ⭐ <span className="font-semibold">{featured.rating}</span>
              </span>
              <span>•</span>
              <span>{featured.year}</span>
              <span>•</span>
              <span>{featured.duration}</span>
              <span>•</span>
              <span className="px-2 py-1 rounded bg-white/10 text-xs uppercase tracking-wider">
                {featured.type === 'movie' ? 'Film' : 'Dizi'}
              </span>
            </div>

            {/* Description */}
            <p className="text-base md:text-lg text-zinc-300 leading-relaxed line-clamp-3">
              {featured.description}
            </p>

            {/* Genres */}
            <div className="flex items-center gap-2 flex-wrap">
              {featured.genre.map((g, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-full bg-white/5 backdrop-blur-sm text-xs text-zinc-400 border border-white/10"
                >
                  {g}
                </span>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4 pt-2">
              <Link
                to={`/content/${featured.id}`}
                data-testid="hero-play-btn"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-primary hover:bg-primary/90 text-white font-semibold shadow-[0_0_30px_rgba(124,58,237,0.4)] hover:scale-105 transition-all duration-300"
              >
                <Play className="w-5 h-5" fill="white" strokeWidth={0} />
                <span>Şimdi İzle</span>
              </Link>
              
              <Link
                to={`/content/${featured.id}`}
                data-testid="hero-info-btn"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-white hover:bg-white/20 transition-all duration-300"
              >
                <Info className="w-5 h-5" strokeWidth={2} />
                <span>Detaylar</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 right-8 flex items-center gap-2">
        {contents.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setImageLoaded(false);
              setCurrentIndex(i);
            }}
            className={`h-1 rounded-full transition-all duration-300 ${
              i === currentIndex ? 'w-8 bg-primary' : 'w-4 bg-white/30 hover:bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default Hero;