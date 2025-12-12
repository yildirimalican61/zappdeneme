import { Home, Film, Tv, Search, User, Heart, Clock } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const location = useLocation();

  const navItems = [
    { icon: Home, label: 'Ana Sayfa', path: '/', testId: 'nav-home' },
    { icon: Film, label: 'Filmler', path: '/movies', testId: 'nav-movies' },
    { icon: Tv, label: 'Diziler', path: '/series', testId: 'nav-series' },
    { icon: Search, label: 'Ara', path: '/search', testId: 'nav-search' },
    { icon: Clock, label: 'Geçmiş', path: '/history', testId: 'nav-history' },
    { icon: Heart, label: 'Favoriler', path: '/favorites', testId: 'nav-favorites' },
    { icon: User, label: 'Profil', path: '/profile', testId: 'nav-profile' },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden md:flex fixed left-0 top-0 h-full w-20 hover:w-64 bg-black/90 backdrop-blur-xl border-r border-white/5 transition-all duration-300 z-50 flex-col py-8 group">
        <div className="px-6 mb-12">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-[0_0_20px_rgba(124,58,237,0.5)]">
              <Film className="w-6 h-6 text-white" strokeWidth={2} />
            </div>
            <span className="font-heading font-bold text-xl text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
              StreamHub
            </span>
          </div>
        </div>
        
        <nav className="flex-1 space-y-2 px-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                data-testid={item.testId}
                className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive
                    ? 'bg-primary text-white shadow-[0_0_20px_rgba(124,58,237,0.3)]'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" strokeWidth={1.5} />
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap text-sm font-medium">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 w-full bg-black/90 backdrop-blur-xl border-t border-white/10 z-50 flex justify-around px-4 py-3">
        {navItems.slice(0, 5).map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              data-testid={`${item.testId}-mobile`}
              className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${
                isActive ? 'text-primary' : 'text-zinc-400'
              }`}
            >
              <Icon className="w-5 h-5" strokeWidth={1.5} />
              <span className="text-xs">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </>
  );
};

export default Sidebar;