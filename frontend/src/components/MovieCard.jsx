import { Play, Plus, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';

const MovieCard = ({ content, onAddToFavorites, isFavorite = false }) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <div
      data-testid={`content-card-${content.id}`}
      className="group relative aspect-[2/3] overflow-hidden rounded-xl border border-white/5 bg-zinc-900/50 transition-all duration-300 hover:scale-105 hover:border-primary/50 hover:shadow-2xl"
    >
      <Link to={`/content/${content.id}`}>
        <img
          src={content.poster_url}
          alt={content.title}
          className={`w-full h-full object-cover transition-all duration-500 ${
            imageLoaded ? 'opacity-100 blur-0' : 'opacity-0 blur-sm'
          }`}
          onLoad={() => setImageLoaded(true)}
          loading="lazy"
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Content Info */}
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="flex-1">
              <h3 className="font-heading font-semibold text-white text-sm line-clamp-1 mb-1">
                {content.title}
              </h3>
              <div className="flex items-center gap-2 text-xs text-zinc-400">
                <span>{content.year}</span>
                <span>•</span>
                <span>⭐ {content.rating}</span>
                <span>•</span>
                <span className="uppercase text-[10px] px-1.5 py-0.5 rounded bg-white/10">
                  {content.type === 'movie' ? 'Film' : 'Dizi'}
                </span>
              </div>
            </div>
            
            <button
              data-testid={`favorite-btn-${content.id}`}
              onClick={(e) => {
                e.preventDefault();
                onAddToFavorites?.(content.id);
              }}
              className="flex-shrink-0 w-8 h-8 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center hover:bg-primary transition-colors"
            >
              {isFavorite ? (
                <Check className="w-4 h-4 text-white" strokeWidth={2} />
              ) : (
                <Plus className="w-4 h-4 text-white" strokeWidth={2} />
              )}
            </button>
          </div>
          
          <div className="flex items-center gap-1 text-[10px] text-zinc-500 uppercase tracking-wider">
            {content.genre.slice(0, 2).map((g, i) => (
              <span key={i}>
                {g}
                {i < content.genre.slice(0, 2).length - 1 && ' • '}
              </span>
            ))}
          </div>
        </div>
        
        {/* Play Button */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-0 group-hover:scale-100 transition-transform duration-300">
          <div className="w-14 h-14 rounded-full bg-primary/90 backdrop-blur-sm flex items-center justify-center shadow-[0_0_30px_rgba(124,58,237,0.5)]">
            <Play className="w-6 h-6 text-white ml-1" fill="white" strokeWidth={0} />
          </div>
        </div>
        
        {/* New Badge */}
        {content.is_new && (
          <div className="absolute top-3 right-3 px-2 py-1 rounded-lg bg-accent-pink/90 backdrop-blur-sm">
            <span className="text-[10px] font-bold text-white uppercase tracking-wider">Yeni</span>
          </div>
        )}
      </Link>
    </div>
  );
};

export default MovieCard;