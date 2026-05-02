import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Ship, Anchor, Lock, Mail, Loader2, Compass, Waves } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils.ts';

const LoginView = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('admin@zpfish.com');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      
      if (res.ok) {
        const data = await res.json();
        localStorage.setItem('zp-user', JSON.stringify(data.user));
        window.location.href = data.user.role === 'admin' ? '/admin' : '/';
      } else {
        setError(isLogin ? 'Invalid credentials' : 'Registration failed');
      }
    } catch (err) {
      setError('Connection error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-full flex items-center justify-center bg-marine-950 overflow-hidden relative p-4">
      {/* Animated waves background */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bottom-0 left-0 right-0 h-40 bg-accent-400"
            initial={{ y: 200 }}
            animate={{ 
              y: [200, 150, 200],
              x: [-20, 20, -20]
            }}
            transition={{ 
              duration: 5 + i, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            style={{ 
              bottom: `${i * 15}px`, 
              opacity: 1 - i * 0.2,
              borderRadius: '50% 50% 0 0'
            }}
          />
        ))}
      </div>

      <div className="flex flex-col lg:flex-row gap-12 w-full max-w-6xl z-10 items-center">
        {/* Info Section: GIS & RS Technology */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex-1 text-white space-y-8 max-w-xl"
        >
          <div className="inline-flex p-3 bg-accent-400 rounded-2xl shadow-xl">
             <Ship size={32} />
          </div>
          <h2 className="text-5xl font-black tracking-tighter leading-tight drop-shadow-2xl">
            Precision Marine <br />
            <span className="text-accent-400">Intelligence</span> 
          </h2>
          
          <div className="space-y-6">
            <div className="bg-white/5 backdrop-blur-md p-6 rounded-3xl border border-white/10 hover:border-accent-400/50 transition-colors group">
               <h3 className="text-lg font-black flex items-center gap-2 mb-2 group-hover:text-accent-400 transition-colors">
                 <Compass size={20} /> GIS Integration
               </h3>
               <p className="text-sm text-cyan-400 leading-relaxed font-medium">
                 Our system leverages **Geographic Information Systems (GIS)** to map and analyze complex spatial data, ensuring pinpoint accuracy for fishing zone boundaries, water depth, and elevation metrics across the Zanzibar archipelago.
               </p>
            </div>

            <div className="bg-white/5 backdrop-blur-md p-6 rounded-3xl border border-white/10 hover:border-accent-400/50 transition-colors group">
               <h3 className="text-lg font-black flex items-center gap-2 mb-2 group-hover:text-accent-400 transition-colors">
                 <Waves size={20} /> Remote Sensing (RS)
               </h3>
               <p className="text-sm text-cyan-400 leading-relaxed font-medium">
                 Built with advanced **Remote Sensing** technology, ZanziFish Pro processes multispectral satellite imagery to monitor sea surface temperatures, chlorophyll concentrations, and wave patterns for real-time fishing predictions.
               </p>
            </div>
          </div>
        </motion.div>

        {/* Auth Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md p-8 bg-marine-900/60 backdrop-blur-2xl rounded-[40px] border border-white/10 shadow-2xl"
        >
          <div className="text-center mb-8">
            <div className="inline-flex p-1 bg-marine-950 rounded-2xl shadow-inner mb-6 w-full">
               <button 
                onClick={() => setIsLogin(true)}
                className={cn(
                  "flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all",
                  isLogin ? "bg-accent-400 text-white shadow-lg" : "text-cyan-400 hover:text-white"
                )}
               >
                 Sign In
               </button>
               <button 
                onClick={() => setIsLogin(false)}
                className={cn(
                  "flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all",
                  !isLogin ? "bg-accent-400 text-white shadow-lg" : "text-cyan-400 hover:text-white"
                )}
               >
                 Register
               </button>
            </div>
            <h1 className="text-3xl font-black text-white tracking-tight">
              {isLogin ? "Welcome Back" : "Fleet Registration"}
            </h1>
            <p className="text-marine-400 font-bold uppercase tracking-widest text-[10px] mt-2">
              {isLogin ? "Access your marine dashboard" : "Join the professional fishing fleet"}
            </p>
          </div>

          <form onSubmit={handleAuth} className="space-y-5">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-cyan-400 uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400/50" size={18} />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-marine-950/50 border border-marine-800 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-accent-400 transition-all font-medium"
                  placeholder="name@example.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-cyan-400 uppercase tracking-widest ml-1">Secure Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400/50" size={18} />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-marine-950/50 border border-marine-800 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-accent-400 transition-all font-medium"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {error && (
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-red-400 text-xs font-bold text-center bg-red-400/10 py-2 rounded-xl border border-red-400/20"
              >
                {error}
              </motion.p>
            )}

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-accent-400 text-white font-black py-4 rounded-2xl hover:bg-accent-500 transition-all transform active:scale-95 flex items-center justify-center gap-2 shadow-xl disabled:opacity-50 mt-4 uppercase tracking-[0.2em] text-xs"
            >
              {loading ? <Loader2 className="animate-spin" /> : (isLogin ? "Bridge Entry" : "Establish Vessel")}
            </button>
          </form>

          {!isLogin && (
            <p className="text-[9px] text-marine-400 mt-6 text-center font-bold px-4 leading-relaxed uppercase">
              By registering, you agree to comply with ZP Marine safety protocols and shared spatial data policies.
            </p>
          )}
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-0 right-0 text-center z-10 hidden lg:block">
        <p className="text-white/20 text-[9px] font-black uppercase tracking-[0.4em]">
          Powered by Advanced Geospatial Engineering & Satellite Intelligence
        </p>
      </div>
    </div>
  );
};

export default LoginView;
