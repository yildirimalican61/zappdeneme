import { ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const PlatformCard = ({ platform, contentCount = 0 }) => {
  return (
    <div
      data-testid={`platform-card-${platform.id}`}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-black/40 backdrop-blur-xl transition-all duration-300 hover:scale-105 hover:border-primary/50 hover:shadow-2xl"
    >
      <Link to={`/platform/${platform.id}`}>
        <div className="p-8">
          {/* Platform Logo/Image */}
          <div className="mb-6 flex items-center justify-center">
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl font-bold text-white transition-all duration-300 group-hover:scale-110"
              style={{
                backgroundColor: `${platform.color}20`,
                boxShadow: `0 0 40px ${platform.color}40`,
              }}
            >
              <img
                src={platform.logo_url}
                alt={platform.name}
                className="w-12 h-12 object-contain opacity-90"
              />
            </div>
          </div>
          
          {/* Platform Info */}
          <div className="text-center">
            <h3 className="font-heading font-bold text-xl text-white mb-2">
              {platform.name}
            </h3>
            <p className="text-sm text-zinc-400 mb-4 line-clamp-2">
              {platform.description}
            </p>
            
            {/* Content Count */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 text-xs text-zinc-300">
              <span className="font-semibold">{contentCount}</span>
              <span>İçerik</span>
            </div>
          </div>
        </div>
        
        {/* Hover Glow Effect */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-3xl"
          style={{ backgroundColor: platform.color }}
        />
      </Link>
      
      {/* External Link Button */}
      <a
        href={platform.website_url}
        target="_blank"
        rel="noopener noreferrer"
        data-testid={`platform-external-${platform.id}`}
        onClick={(e) => e.stopPropagation()}
        className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white/20"
      >
        <ExternalLink className="w-4 h-4 text-white" strokeWidth={2} />
      </a>
    </div>
  );
};

export default PlatformCard;