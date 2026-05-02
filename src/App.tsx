/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, createContext, useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate, Link } from 'react-router-dom';
import { 
  Anchor, 
  Map as MapIcon, 
  LayoutDashboard, 
  User as UserIcon, 
  LogOut, 
  Ship, 
  CloudRain, 
  Settings, 
  Menu,
  X,
  Compass,
  Waves
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { User, FishingSite } from './types.ts';
import { cn } from './lib/utils.ts';

// --- Context & Auth ---
interface AuthContextType {
  user: User | null;
  login: (email: string, pass: string) => Promise<boolean>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('zp-user');
    return saved ? JSON.parse(saved) : null;
  });
  const [loading, setLoading] = useState(false);

  const login = async (email: string, pass: string) => {
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: pass })
      });
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
        localStorage.setItem('zp-user', JSON.stringify(data.user));
        return true;
      }
      return false;
    } catch (err) {
      console.error(err);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('zp-user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

// --- Components ---

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="h-16 bg-marine-950 text-white flex items-center justify-between px-6 sticky top-0 z-50 shadow-xl border-b border-marine-800">
      <div className="flex items-center gap-2">
        <div className="bg-accent-400 p-1.5 rounded-lg shadow-lg">
          <Anchor size={20} className="text-white" />
        </div>
        <span className="font-bold text-lg tracking-tight hidden sm:inline">ZanziFish <span className="text-accent-400">Pro</span></span>
      </div>

      <div className="flex items-center gap-4">
        {user && (
          <>
            <div className="hidden md:flex items-center gap-6 mr-4 border-r border-white/10 pr-6">
               <Link to="/" className="text-xs font-bold uppercase tracking-widest hover:text-accent-400 transition-colors">Explorer</Link>
               {user.role === 'admin' && (
                 <Link to="/admin" className="text-xs font-bold uppercase tracking-widest hover:text-accent-400 transition-colors">Admin</Link>
               )}
               <Link to="/profile" className="text-xs font-bold uppercase tracking-widest hover:text-accent-400 transition-colors">Profile</Link>
            </div>
            <Link to="/profile" className="flex items-center gap-3 bg-marine-900 px-3 py-1.5 rounded-xl border border-marine-800/50 hover:bg-marine-800 transition-colors group">
              <img src={user.avatar} alt="avatar" className="w-8 h-8 rounded-full border-2 border-accent-400 bg-white" />
              <div className="hidden md:block">
                <p className="text-xs font-bold leading-tight">{user.name}</p>
                <p className="text-[10px] text-marine-400 leading-tight uppercase tracking-widest font-bold">Verified {user.role}</p>
              </div>
            </Link>
            <button 
              onClick={() => { logout(); navigate('/login'); }}
              className="p-2 hover:bg-red-500/20 rounded-lg transition-colors group relative"
              title="Logout"
            >
              <LogOut size={20} className="text-red-400" />
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

// --- Views (Placeholders first, then populate) ---
import LoginView from './views/LoginView.tsx';
import UserDashboard from './views/UserDashboard.tsx';
import AdminDashboard from './views/AdminDashboard.tsx';
import ProfileView from './views/ProfileView.tsx';

const ProtectedRoute = ({ children, adminOnly = false }: { children: React.ReactNode, adminOnly?: boolean }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (adminOnly && user.role !== 'admin') return <Navigate to="/" />;
  return <>{children}</>;
};

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen flex flex-col font-sans">
          <Navbar />
          <main className="flex-1 overflow-hidden relative">
            <Routes>
              <Route path="/login" element={<LoginView />} />
              <Route path="/" element={
                 <ProtectedRoute>
                   <UserDashboard />
                 </ProtectedRoute>
              } />
              <Route path="/admin" element={
                 <ProtectedRoute adminOnly>
                   <AdminDashboard />
                 </ProtectedRoute>
              } />
               <Route path="/profile" element={
                 <ProtectedRoute>
                   <ProfileView />
                 </ProtectedRoute>
              } />
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
}
