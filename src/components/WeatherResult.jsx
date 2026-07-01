import { getWeatherIcon } from '../utils/getWeatherIcon.jsx';
import { WiThermometer, WiHumidity, WiStrongWind, WiBarometer } from 'weather-icons-react';
import { getWeatherTheme } from '../utils/weatherGradients.js';
import { getLocalTime } from '../utils/getLocalTime.js';
import WeatherCardParticles from './WeatherCardParticles.jsx';
import MiniDailyStrip from './MiniDailyStrip.jsx';

const WeatherResult = ({ weather, forecast, error, loading, timezone }) => {
  if (error) {
    return (
      <div className={`text-white transition-opacity duration-500 ${loading ? 'opacity-60' : 'opacity-100'}`}>
        <div className="bg-red-500/20 border border-red-500/30 p-4 rounded-2xl mb-6 text-center max-w-lg mx-auto animate-pulse">
          <p className="text-red-200 font-semibold text-lg">{error}</p>
        </div>
      </div>
    );
  }

  if (!weather) return null;

  const isNight = weather.weather[0].icon.endsWith('n');
  const theme = getWeatherTheme(weather.weather[0].id, isNight);
  const { time, dateString } = getLocalTime(timezone);

  // Find min and max for the current day from forecast if available, else fallback to current weather
  let tempMax = weather.main.temp_max;
  let tempMin = weather.main.temp_min;
  
  if (forecast && forecast.length > 0) {
     const todayForecasts = forecast.filter(item => {
        const itemDate = new Date(item.dt * 1000).getDate();
        const currentLocalTime = new Date(Date.now() + (timezone || 0) * 1000);
        return itemDate === currentLocalTime.getUTCDate();
     });
     
     if(todayForecasts.length > 0) {
         tempMax = Math.max(...todayForecasts.map(f => f.main.temp_max));
         tempMin = Math.min(...todayForecasts.map(f => f.main.temp_min));
     }
  }

  return (
    <div className={`text-white transition-opacity duration-500 ${loading ? 'opacity-60' : 'opacity-100'} max-w-lg mx-auto`}>
      <div className="space-y-6">
        {/* Main Weather Card */}
        <div 
          className="relative flex flex-col p-6 sm:p-8 rounded-3xl shadow-2xl overflow-hidden"
          style={{ background: theme.gradient }}
        >
          {/* Particles Background */}
          <WeatherCardParticles particleType={theme.particleType} />

          {/* Header */}
          <div className="relative z-20 flex justify-between items-start mb-6">
            <div className="flex items-center space-x-2">
              <div className="transform hover:scale-110 transition-transform duration-300">
                {getWeatherIcon(weather.weather[0].id, 32)}
              </div>
              <span className="text-lg sm:text-xl font-medium capitalize text-white drop-shadow-sm">
                {weather.weather[0].description}
              </span>
            </div>
            
            <div className="text-right">
              <div className="text-xl sm:text-2xl font-semibold tracking-wide drop-shadow-sm">
                {time}
              </div>
              <div className="text-xs sm:text-sm text-white/80 uppercase tracking-wider font-medium">
                {dateString}
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="relative z-20 flex justify-between items-end">
             <div>
                <p className="text-7xl sm:text-8xl font-bold tracking-tighter leading-none drop-shadow-md">
                  {Math.round(weather.main.temp)}°
                </p>
                <div className="mt-2 text-sm sm:text-base font-medium text-white/90 drop-shadow-sm">
                  {Math.round(tempMax)}° / {Math.round(tempMin)}°
                </div>
             </div>
             
             <div className="text-right pb-2">
                <h2 className="text-lg sm:text-xl font-semibold tracking-wide drop-shadow-md">
                  {weather.name}
                </h2>
                <p className="text-sm text-white/80 font-medium">
                  {weather.sys.country}
                </p>
             </div>
          </div>
          
          {/* Mini Forecast Strip */}
          <div className="relative z-20">
             <MiniDailyStrip forecastList={forecast} />
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {/* Feels Like */}
          <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105">
            <WiThermometer size={28} color="#ffffff" className="text-white/80 mb-1" />
            <span className="text-[11px] text-white/70 font-medium uppercase tracking-wider">Feels Like</span>
            <span className="text-lg font-bold text-white mt-1">
              {Math.round(weather.main.feels_like)}°C
            </span>
          </div>

          {/* Humidity */}
          <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105">
            <WiHumidity size={28} color="#ffffff" className="text-white/80 mb-1" />
            <span className="text-[11px] text-white/70 font-medium uppercase tracking-wider">Humidity</span>
            <span className="text-lg font-bold text-white mt-1">
              {weather.main.humidity}%
            </span>
          </div>

          {/* Wind Speed */}
          <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105">
            <WiStrongWind size={28} color="#ffffff" className="text-white/80 mb-1" />
            <span className="text-[11px] text-white/70 font-medium uppercase tracking-wider">Wind</span>
            <span className="text-lg font-bold text-white mt-1">
              {Math.round(weather.wind.speed * 3.6)} km/h
            </span>
          </div>

          {/* Pressure */}
          <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105">
            <WiBarometer size={28} color="#ffffff" className="text-white/80 mb-1" />
            <span className="text-[11px] text-white/70 font-medium uppercase tracking-wider">Pressure</span>
            <span className="text-lg font-bold text-white mt-1">
              {weather.main.pressure} hPa
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherResult;