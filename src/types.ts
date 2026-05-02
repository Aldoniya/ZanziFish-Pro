export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  avatar?: string;
}

export interface FishingSite {
  id: number;
  name: string;
  lat: number;
  lng: number;
  elevation: number;
  description: string;
  tags: string[];
}

export interface WeatherData {
  temp: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  forecast: Array<{
    date: string;
    temp: number;
    condition: string;
  }>;
}

export interface DashboardStats {
  totalUsers: number;
  activeSites: number;
  recentAlerts: number;
  userTrends: Array<{ name: string; count: number }>;
}
