import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User as UserIcon, 
  Mail, 
  Shield, 
  Calendar, 
  LogOut, 
  Anchor,
  Edit,
  Camera,
  Settings,
  Bell,
  Waves
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils.ts';

const ProfileView = () => {
  const savedUser = localStorage.getItem('zp-user');
  const user = savedUser ? JSON.parse(savedUser) : null;
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('zp-user');
    window.location.href = '/login';
  };

  if (!user) return null;

  return (
    <div className="h-full bg-sand overflow-y-auto p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[40px] shadow-2xl overflow-hidden border border-marine-600/10"
        >
          {/* Header/Cover */}
          <div className="h-48 bg-marine-950 relative">
            <div className="absolute inset-0 opacity-10">
               <Anchor size={200} className="text-white absolute -right-10 -bottom-10 rotate-12" />
            </div>
            <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-white to-transparent"></div>
          </div>

          {/* Profile Section */}
          <div className="px-8 pb-12 relative">
            <div className="flex flex-col md:flex-row gap-8 items-end -mt-20 mb-8">
              <div className="relative group">
                <img 
                  src={user.avatar} 
                  alt={user.name} 
                  className="w-40 h-40 rounded-[40px] bg-white border-8 border-white shadow-2xl relative z-10"
                />
                <button className="absolute bottom-2 right-2 z-20 bg-accent-400 text-white p-3 rounded-2xl shadow-lg border-4 border-white opacity-0 group-hover:opacity-100 transition-all transform hover:scale-110">
                   <Camera size={18} />
                </button>
              </div>
              
              <div className="flex-1 pb-4">
                <div className="flex items-center gap-3 mb-1">
                  <h1 className="text-4xl font-black text-marine-950 tracking-tighter">{user.name}</h1>
                  {user.role === 'admin' && (
                    <span className="bg-accent-400 text-white text-[10px] font-black px-3 py-1 rounded-full flex items-center gap-1 uppercase tracking-widest shadow-sm">
                      <Shield size={10} /> Authorized
                    </span>
                  )}
                </div>
                <p className="text-slate-500 font-black text-xs uppercase tracking-[0.2em] flex items-center gap-2">
                   {user.email}
                </p>
              </div>

              <div className="flex gap-3 pb-4">
                 <button className="p-3 bg-slate-100 rounded-2xl border border-slate-200 hover:bg-white transition-colors">
                    <Settings size={20} className="text-slate-600" />
                 </button>
                 <button className="px-6 py-3 bg-marine-900 text-white font-black rounded-2xl flex items-center gap-2 hover:bg-marine-950 transition-all shadow-xl text-xs tracking-widest uppercase">
                    <Edit size={18} /> Update
                 </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               <div className="md:col-span-2 space-y-8">
                 <section>
                    <h3 className="text-[10px] font-black text-cyan-700 uppercase tracking-widest mb-6 border-b border-cyan-100 pb-2">Vessel Operator Credentials</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                       <InfoField icon={<Shield size={18} />} label="Access Level" value={user.role.toUpperCase()} />
                       <InfoField icon={<Calendar size={18} />} label="License Date" value="May 2026" />
                       <InfoField icon={<Bell size={18} />} label="Radio Alerts" value="STANDBY" />
                       <InfoField icon={<Anchor size={18} />} label="Nav Rank" value="Fleet Master" />
                    </div>
                 </section>

                 <section className="bg-cyan-50 p-6 rounded-[32px] border border-cyan-100 relative overflow-hidden group">
                   <div className="relative z-10">
                     <h3 className="font-black text-marine-950 mb-2 flex items-center gap-2">
                       <Shield className="text-accent-400" size={18} />
                       Marine Safety Verification
                     </h3>
                     <p className="text-sm text-slate-600 font-medium leading-relaxed">Your credentials have been verified by the ZP Marine Authority. You have active clearance for restricted fishing zones and real-time fleet analytics across the archipelago.</p>
                   </div>
                   <Waves className="absolute -bottom-6 -right-6 text-cyan-200 opacity-20 group-hover:scale-110 transition-transform" size={120} />
                 </section>
               </div>

               <div className="space-y-6">
                 <div className="bg-white border border-slate-200 p-6 rounded-[32px] shadow-sm space-y-4">
                    <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">System Access</h3>
                    <button 
                       onClick={handleLogout}
                       className="w-full flex items-center justify-between p-4 bg-red-50 text-red-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all shadow-sm group"
                    >
                       <span>END SESSION</span>
                       <LogOut size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                    <div className="pt-2">
                       <p className="text-[9px] text-slate-400 font-bold leading-tight">Last session: 2 mins ago from Stone Town Terminal</p>
                    </div>
                 </div>
               </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

const InfoField = ({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) => (
  <div className="flex items-center gap-4 p-4 bg-marine-600/5 rounded-2xl border border-marine-600/10">
     <div className="text-marine-700">{icon}</div>
     <div>
        <p className="text-[10px] font-bold text-marine-600 uppercase tracking-widest uppercase">{label}</p>
        <p className="text-marine-900 font-black">{value}</p>
     </div>
  </div>
);

export default ProfileView;
