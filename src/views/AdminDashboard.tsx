import React, { useState, useEffect } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { 
  Users, 
  Ship, 
  AlertTriangle, 
  Plus, 
  Trash2, 
  Edit, 
  CheckCircle,
  TrendingUp,
  MapPin,
  MoreVertical,
  Activity,
  Waves
} from 'lucide-react';
import { motion } from 'motion/react';
import { FishingSite, DashboardStats } from '../types.ts';
import { cn } from '../lib/utils.ts';

const AdminDashboard = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [sites, setSites] = useState<FishingSite[]>([]);
  const [activeTab, setActiveTab] = useState<'stats' | 'sites'>('stats');

  useEffect(() => {
    fetch('/api/stats').then(res => res.json()).then(setStats);
    fetch('/api/sites').then(res => res.json()).then(setSites);
  }, []);

  return (
    <div className="h-full bg-sand overflow-y-auto">
      <div className="max-w-7xl mx-auto p-8">
        <header className="flex justify-between items-end mb-10">
          <div>
            <h1 className="text-4xl font-black text-marine-950 tracking-tighter">COMMAND DECK</h1>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px] mt-1">Marine resource management & fleet monitoring</p>
          </div>
          <div className="flex bg-marine-900 p-1 rounded-xl shadow-inner shadow-black/20">
            <button 
              onClick={() => setActiveTab('stats')}
              className={cn(
                "px-6 py-2 rounded-lg text-xs font-black transition-all uppercase tracking-widest",
                activeTab === 'stats' ? "bg-accent-400 text-white shadow-lg" : "text-cyan-400 hover:text-white"
              )}
            >
              METRICS
            </button>
            <button 
              onClick={() => setActiveTab('sites')}
              className={cn(
                "px-6 py-2 rounded-lg text-xs font-black transition-all uppercase tracking-widest",
                activeTab === 'sites' ? "bg-accent-400 text-white shadow-lg" : "text-cyan-400 hover:text-white"
              )}
            >
              ZONE MAPPING
            </button>
          </div>
        </header>

        {activeTab === 'stats' ? (
          <div className="space-y-8">
            {/* Top Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <StatCard 
                 icon={<Users className="text-white" />} 
                 label="Total Fishermen" 
                 value={stats?.totalUsers || 0} 
                 trend="+12% from last wk"
                 iconBg="bg-cyan-600"
              />
              <StatCard 
                 icon={<Ship className="text-white" />} 
                 label="Active Zones" 
                 value={stats?.activeSites || 0} 
                 iconBg="bg-accent-400"
              />
              <StatCard 
                 icon={<Activity className="text-white" />} 
                 label="Avg Elevation" 
                 value="4.2m" 
                 iconBg="bg-cyan-700"
              />
              <StatCard 
                 icon={<AlertTriangle className="text-white" />} 
                 label="Coastal Alerts" 
                 value={stats?.recentAlerts || 0} 
                 iconBg="bg-red-500"
              />
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-xl relative overflow-hidden">
                <div className="flex justify-between items-center mb-10">
                  <div>
                    <h3 className="font-black text-xl tracking-tight text-marine-950">Vessel Activity Trend</h3>
                    <p className="text-[10px] uppercase font-black text-slate-500 tracking-widest">Growth Analytics</p>
                  </div>
                  <div className="w-10 h-10 bg-cyan-100 rounded-xl flex items-center justify-center">
                    <TrendingUp className="text-cyan-600" size={20} />
                  </div>
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={stats?.userTrends}>
                      <defs>
                        <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#fb923c" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#fb923c" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 700, fill: '#64748b'}} />
                      <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 700, fill: '#64748b'}} />
                      <Tooltip 
                        contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', background: '#164e63', color: '#fff' }}
                      />
                      <Area type="monotone" dataKey="count" stroke="#fb923c" strokeWidth={4} fillOpacity={1} fill="url(#colorCount)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-marine-900 p-8 rounded-[32px] text-white shadow-2xl relative overflow-hidden group">
                 <div className="relative z-10">
                   <div className="flex items-center gap-3 mb-6">
                      <div className="w-12 h-12 bg-accent-400 rounded-2xl flex items-center justify-center shadow-lg">
                        <Waves size={24} />
                      </div>
                      <div>
                        <h3 className="font-black text-xl tracking-tight">Marine Conservation</h3>
                        <p className="text-cyan-400 text-[10px] font-bold uppercase tracking-widest">Real-time Biodiversity monitoring</p>
                      </div>
                   </div>
                   
                   <div className="space-y-5">
                     {[
                       { name: 'Mnemba Atoll', load: 85, color: 'bg-accent-400' },
                       { name: 'Kizimkazi', load: 42, color: 'bg-cyan-400' },
                       { name: 'Misali Island', load: 12, color: 'bg-cyan-600' },
                     ].map(item => (
                       <div key={item.name}>
                         <div className="flex justify-between text-[10px] font-black uppercase tracking-[0.2em] mb-2">
                           <span>{item.name}</span>
                           <span className="text-cyan-400">{item.load}% Saturation</span>
                         </div>
                         <div className="h-2.5 bg-white/10 rounded-full overflow-hidden">
                           <motion.div 
                             initial={{ width: 0 }}
                             animate={{ width: `${item.load}%` }}
                             className={cn("h-full", item.color)} 
                           />
                         </div>
                       </div>
                     ))}
                   </div>
                 </div>
                 <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                    <Ship size={200} />
                 </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex justify-between items-center mb-8 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
               <div>
                  <h3 className="text-2xl font-black tracking-tight text-marine-950 uppercase">Zone Management</h3>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Mapping {sites.length} active fishing sites</p>
               </div>
               <button className="bg-accent-400 text-white px-6 py-3 rounded-2xl flex items-center gap-2 font-black shadow-lg hover:bg-accent-500 transition-all uppercase text-xs tracking-widest">
                 <Plus size={18} /> New site
               </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sites.map(site => (
                <div key={site.id} className="bg-white p-6 rounded-[32px] border border-slate-200 hover:border-accent-400 hover:shadow-2xl transition-all group relative overflow-hidden">
                   <div className="flex justify-between items-start mb-6">
                      <div className="w-12 h-12 bg-cyan-50 rounded-2xl flex items-center justify-center text-cyan-700 group-hover:bg-accent-400 group-hover:text-white transition-colors">
                        <MapPin size={24} />
                      </div>
                      <div className="flex gap-1">
                         <button className="w-8 h-8 flex items-center justify-center hover:bg-cyan-50 rounded-lg transition-colors"><Edit size={16} /></button>
                         <button className="w-8 h-8 flex items-center justify-center hover:bg-red-50 text-red-500 rounded-lg transition-colors"><Trash2 size={16} /></button>
                      </div>
                   </div>
                   <h4 className="font-black text-lg mb-1 text-marine-950 uppercase tracking-tight">{site.name}</h4>
                   <p className="text-xs text-slate-500 font-bold mb-6 line-clamp-2">{site.description}</p>
                   <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                      <div className="flex gap-1">
                        {site.tags.slice(0, 2).map(tag => (
                          <span key={tag} className="text-[8px] px-2 py-0.5 bg-slate-100 rounded-full font-black uppercase text-slate-600 tracking-tighter">{tag}</span>
                        ))}
                      </div>
                      <span className="text-[9px] font-black text-cyan-600 uppercase tracking-widest">ID {site.id}00X</span>
                   </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const StatCard = ({ icon, label, value, trend, iconBg = "bg-white" }: { icon: React.ReactNode, label: string, value: string | number, trend?: string, iconBg?: string }) => (
  <div className="bg-white p-6 rounded-[32px] border border-slate-200 shadow-xl group hover:border-accent-400 transition-colors">
    <div className={cn("w-12 h-12 flex items-center justify-center rounded-2xl mb-6 shadow-lg", iconBg)}>
      {icon}
    </div>
    <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-1">{label}</p>
    <p className="text-4xl font-black text-marine-950 tracking-tighter">{value}</p>
    {trend && <p className="text-[10px] font-black text-cyan-600 mt-2 uppercase tracking-tight">{trend}</p>}
  </div>
);

export default AdminDashboard;
