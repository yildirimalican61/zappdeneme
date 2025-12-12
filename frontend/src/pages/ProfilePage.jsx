import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { User, Mail, LogOut } from 'lucide-react';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ProfilePage = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/auth');
      return;
    }

    try {
      const response = await axios.get(`${API}/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUser(response.data);
    } catch (error) {
      console.error('Error loading profile:', error);
      toast.error('Profil yüklenirken bir hata oluştu');
      if (error.response?.status === 401) {
        handleLogout();
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    toast.success('Çıkış yapıldı');
    navigate('/auth');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background pb-32 md:pb-16">
      <div className="container mx-auto px-6 md:px-12 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="font-heading font-bold text-4xl md:text-5xl text-white mb-4 tracking-tight">
            Profilim
          </h1>
          <p className="text-lg text-zinc-400">
            Hesap bilgilerinizi görüntüleyin
          </p>
        </div>

        {/* Profile Card */}
        <div className="max-w-2xl">
          <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl p-8">
            {/* Avatar */}
            <div className="flex items-center gap-6 mb-8">
              <div className="w-24 h-24 rounded-full bg-primary/20 border-2 border-primary/30 flex items-center justify-center shadow-[0_0_30px_rgba(124,58,237,0.3)]">
                <User className="w-12 h-12 text-primary" strokeWidth={2} />
              </div>
              <div>
                <h2 className="font-heading font-bold text-2xl text-white mb-1">
                  {user.full_name}
                </h2>
                <p className="text-zinc-400">@{user.username}</p>
              </div>
            </div>

            {/* Info */}
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5">
                <Mail className="w-5 h-5 text-zinc-400" />
                <div>
                  <div className="text-xs text-zinc-500 mb-1">E-posta</div>
                  <div className="text-white">{user.email}</div>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5">
                <User className="w-5 h-5 text-zinc-400" />
                <div>
                  <div className="text-xs text-zinc-500 mb-1">Kullanıcı Adı</div>
                  <div className="text-white">{user.username}</div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <button
              data-testid="logout-btn"
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-3 px-6 py-3 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 font-medium transition-all"
            >
              <LogOut className="w-5 h-5" strokeWidth={2} />
              <span>Çıkış Yap</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;