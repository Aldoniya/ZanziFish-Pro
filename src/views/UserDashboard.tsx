import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, Polyline } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { 
  Navigation, 
  Cloud, 
  Thermometer, 
  Wind, 
  Droplets,
  Search,
  Compass,
  ArrowRight,
  Clock,
  ExternalLink,
  MapPin,
  Waves,
  Sun,
  CloudRain,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FishingSite, WeatherData } from '../types.ts';
import { formatTime, cn } from '../lib/utils.ts';

// Fix Leaflet marker icons
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});

const UserDashboard = () => {
  const [sites, setSites] = useState<FishingSite[]>([]);
  const [selectedSite, setSelectedSite] = useState<FishingSite | null>(null);
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loadingWeather, setLoadingWeather] = useState(false);

  useEffect(() => {
    fetch('/api/sites')
      .then(res => res.json())
      .then(setSites);

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setUserLocation([pos.coords.latitude, pos.coords.longitude]),
        () => setUserLocation([-6.1659, 39.2026]) // Default to Stone Town if denied
      );
    }
  }, []);

  const fetchWeather = async (site: FishingSite) => {
    setLoadingWeather(true);
    // Mocking real API response structure
    setTimeout(() => {
      setWeather({
        temp: 28 + Math.random() * 4,
        condition: 'Partly Cloudy',
        humidity: 75,
        windSpeed: 12,
        forecast: [
          { date: 'Mon', temp: 29, condition: 'Sunny' },
          { date: 'Tue', temp: 30, condition: 'Sunny' },
          { date: 'Wed', temp: 28, condition: 'Rainy' },
          { date: 'Thu', temp: 27, condition: 'Cloudy' },
          { date: 'Fri', temp: 29, condition: 'Sunny' },
          { date: 'Sat', temp: 31, condition: 'Sunny' },
          { date: 'Sun', temp: 30, condition: 'Cloudy' },
        ]
      });
      setLoadingWeather(false);
    }, 800);
  };

  const handleSiteSelect = (site: FishingSite) => {
    setSelectedSite(site);
    fetchWeather(site);
  };

  const filteredSites = sites.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="flex h-full overflow-hidden bg-sand">
      {/* Sidebar - Site Explorer */}
      <div className="w-80 border-r border-marine-800 flex flex-col bg-marine-950 text-white shadow-xl z-20">
        <div className="p-6 border-b border-marine-800">
          <h2 className="text-xl font-bold tracking-tight flex items-center gap-2 mb-8">
             <div className="w-8 h-8 bg-accent-400 rounded-lg flex items-center justify-center shadow-lg">
                <Waves className="text-white" size={18} />
             </div>
             ZanziFish <span className="text-accent-400">Pro</span>
          </h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-cyan-400/50" size={18} />
            <input 
              type="text" 
              placeholder="Search site or fish..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-marine-900 border-none rounded-xl py-3 pl-10 pr-4 text-sm focus:ring-2 focus:ring-accent-400 transition-all font-medium placeholder-cyan-400/30"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {filteredSites.map(site => (
            <motion.button
              key={site.id}
              whileHover={{ x: 4 }}
              onClick={() => handleSiteSelect(site)}
              className={cn(
                "w-full text-left p-4 rounded-xl transition-all border-l-4",
                selectedSite?.id === site.id 
                  ? "bg-marine-800/50 border-accent-400 shadow-lg" 
                  : "bg-transparent border-transparent hover:bg-marine-900/50 text-cyan-200"
              )}
            >
              <p className={cn("font-bold tracking-tight", selectedSite?.id === site.id ? "text-white" : "text-cyan-100")}>
                {site.name}
              </p>
              <div className="flex items-center gap-2 mt-1">
                <MapPin size={12} className="text-accent-400" />
                <span className="text-[10px] uppercase font-bold tracking-widest text-cyan-400">
                  {site.lat.toFixed(2)}, {site.lng.toFixed(2)}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 relative">
        <MapContainer center={[-6.1659, 39.2026]} zoom={10} className="w-full h-full">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {userLocation && (
            <Marker position={userLocation}>
              <Popup>You are here</Popup>
            </Marker>
          )}

          {sites.map(site => (
            <Marker 
              key={site.id} 
              position={[site.lat, site.lng]}
              eventHandlers={{ click: () => handleSiteSelect(site) }}
            >
              <Popup>
                <div className="font-bold">{site.name}</div>
                <div className="text-xs">{site.description}</div>
              </Popup>
            </Marker>
          ))}

          {selectedSite && <RecenterMap lat={selectedSite.lat} lng={selectedSite.lng} />}
          {selectedSite && userLocation && (
            <Polyline 
               positions={[userLocation, [selectedSite.lat, selectedSite.lng]]} 
               color="#fb923c" 
               dashArray="4, 4"
               weight={3}
            />
          )}
        </MapContainer>

        {/* Floating Info Panels */}
        <AnimatePresence>
          {selectedSite && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="absolute top-6 left-6 right-6 flex flex-col gap-4 z-[1000] pointer-events-none"
            >
              {/* Site Metrics Header */}
              <div className="bg-white/90 backdrop-blur-md p-5 rounded-2xl shadow-xl flex items-center justify-between border border-white max-w-4xl mx-auto w-full pointer-events-auto">
                 <div className="flex items-center gap-6">
                   <div>
                     <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Active Target</p>
                     <p className="font-bold text-lg text-marine-950">{selectedSite.name}</p>
                   </div>
                   <div className="h-10 w-px bg-slate-200 hidden md:block"></div>
                   <div className="text-center hidden md:block">
                     <p className="text-[10px] text-slate-500 uppercase font-bold">Coordinates</p>
                     <p className="font-mono text-sm">{selectedSite.lat.toFixed(4)}° S, {selectedSite.lng.toFixed(4)}° E</p>
                   </div>
                   <div className="h-10 w-px bg-slate-200 hidden lg:block"></div>
                   <div className="text-center hidden lg:block">
                     <p className="text-[10px] text-slate-500 uppercase font-bold">Elevation</p>
                     <p className="font-bold">{selectedSite.elevation}m <span className="text-xs font-normal opacity-60">Depth</span></p>
                   </div>
                 </div>
                 <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-[10px] text-slate-500 uppercase font-bold">Arrival</p>
                      <p className="font-bold text-accent-500">{userLocation ? '22 mins' : 'N/A'}</p>
                    </div>
                    <button onClick={() => setSelectedSite(null)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                      <X className="text-slate-400" size={20} />
                    </button>
                 </div>
              </div>

              {/* Bottom Weather & Forecast Panel */}
              <div className="fixed bottom-6 left-[344px] right-6 grid grid-cols-12 gap-4 pointer-events-auto">
                <div className="col-span-12 lg:col-span-3 bg-white/90 backdrop-blur-md p-5 rounded-2xl shadow-xl border border-white">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="text-[10px] text-slate-500 uppercase font-bold">Current Weather</p>
                      <h2 className="text-3xl font-bold text-marine-950">{weather ? `${Math.round(weather.temp)}°C` : '--'}</h2>
                    </div>
                    <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600 shadow-sm border border-yellow-200">
                      <Sun size={24} />
                    </div>
                  </div>
                  <p className="text-[10px] font-bold text-slate-600 uppercase tracking-tight">
                    {loadingWeather ? 'Syncing...' : 'High Tide in 4h 12m. Gentle SE winds.'}
                  </p>
                </div>

                <div className="col-span-12 lg:col-span-9 bg-marine-900/90 backdrop-blur-md p-5 rounded-2xl shadow-xl text-white border border-marine-800">
                  <p className="text-[10px] text-cyan-400 uppercase font-bold mb-4 tracking-[0.2em]">7-Day Site Prediction</p>
                  <div className="flex justify-between items-center text-center">
                    {weather?.forecast.map((day, i) => (
                      <div key={i} className="space-y-1">
                        <p className="text-xs text-cyan-300 font-bold">{day.date}</p>
                        <p className="font-black text-lg">{day.temp}°</p>
                        <div className={cn(
                          "w-6 h-1 rounded-full mx-auto",
                          day.temp > 29 ? "bg-accent-400" : "bg-cyan-400"
                        )}></div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

// --- Sub-components ---

const RecenterMap = ({ lat, lng }: { lat: number; lng: number }) => {
  const map = useMap();
  useEffect(() => {
    map.setView([lat, lng], 13, { animate: true });
  }, [lat, lng, map]);
  return null;
};

const MetricBox = ({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) => (
  <div className="bg-marine-600/5 p-3 rounded-2xl border border-marine-600/10">
    <div className="flex items-center gap-2 mb-1 text-marine-700">
      {icon}
      <span className="text-[9px] font-black uppercase tracking-widest opacity-60">{label}</span>
    </div>
    <p className="text-sm font-black text-marine-900 truncate">{value}</p>
  </div>
);

const WeatherIcon = ({ condition, className }: { condition: string, className?: string }) => {
  if (condition.includes('Sun')) return <Sun className={cn("text-yellow-400", className)} size={16} />;
  if (condition.includes('Rain')) return <CloudRain className={cn("text-blue-400", className)} size={16} />;
  return <Cloud className={cn("text-white/60", className)} size={16} />;
};

export default UserDashboard;
