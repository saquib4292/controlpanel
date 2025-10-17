import { useEffect, useState } from 'react';
import * as Icons from 'lucide-react';
import type { WeatherData } from '../types';
import { fetchWeather } from '../utils/weatherService';
import { getTimeGreeting } from '../utils/timeGreeting';

export default function Dashboard() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [greeting, setGreeting] = useState<string>('');

  useEffect(() => {
    setGreeting(getTimeGreeting());
    fetchWeather().then(setWeather);
  }, []);

  const IconComponent = weather ? (Icons as any)[weather.icon] || Icons.Sun : Icons.Sun;

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1 className="greeting">{greeting}</h1>
        <p className="subtitle">Welcome to your smart home</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card weather-card">
          <div className="stat-icon">
            <IconComponent size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-label">Temperature</div>
            <div className="stat-value">
              {weather ? `${weather.temperature}°C` : 'Loading...'}
            </div>
            {weather && <div className="stat-detail">{weather.condition}</div>}
          </div>
        </div>

        <div className="stat-card energy-card">
          <div className="stat-icon">
            <Icons.Zap size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-label">Energy Usage</div>
            <div className="stat-value">4.2 kWh</div>
            <div className="stat-detail">Today</div>
          </div>
        </div>

        <div className="stat-card devices-card">
          <div className="stat-icon">
            <Icons.Home size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-label">Active Devices</div>
            <div className="stat-value">13/19</div>
            <div className="stat-detail">Powered On</div>
          </div>
        </div>
      </div>
    </div>
  );
}
