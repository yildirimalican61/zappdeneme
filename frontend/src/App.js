import '@/App.css';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import Sidebar from './components/Sidebar';
import HomePage from './pages/HomePage';
import MoviesPage from './pages/MoviesPage';
import SeriesPage from './pages/SeriesPage';
import SearchPage from './pages/SearchPage';
import HistoryPage from './pages/HistoryPage';
import FavoritesPage from './pages/FavoritesPage';
import ProfilePage from './pages/ProfilePage';
import AuthPage from './pages/AuthPage';
import ContentDetailPage from './pages/ContentDetailPage';
import PlatformDetailPage from './pages/PlatformDetailPage';
import PlatformsPage from './pages/PlatformsPage';

function App() {
  return (
    <BrowserRouter>
      <div className="App min-h-screen bg-background">
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#18181b',
              color: '#fafafa',
              border: '1px solid #27272a',
            },
          }}
        />
        
        <Routes>
          <Route path="/auth" element={<AuthPage />} />
          
          <Route
            path="/*"
            element={
              <div className="flex">
                <Sidebar />
                <main className="flex-1 md:ml-20">
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/movies" element={<MoviesPage />} />
                    <Route path="/series" element={<SeriesPage />} />
                    <Route path="/search" element={<SearchPage />} />
                    <Route path="/history" element={<HistoryPage />} />
                    <Route path="/favorites" element={<FavoritesPage />} />
                    <Route path="/profile" element={<ProfilePage />} />
                    <Route path="/platforms" element={<PlatformsPage />} />
                    <Route path="/platform/:platformId" element={<PlatformDetailPage />} />
                    <Route path="/content/:contentId" element={<ContentDetailPage />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                  </Routes>
                </main>
              </div>
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;