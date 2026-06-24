import { getWeatherIcon } from '../utils/getWeatherIcon.jsx';
import { WiThermometer, WiHumidity, WiStrongWind, WiBarometer } from 'weather-icons-react';

const WeatherResult = ({ weather, error, loading }) => {
  return (
    <div className={`text-white transition-opacity duration-500 ${loading ? 'opacity-60' : 'opacity-100'}`}>
      {error && (
        <div className="bg-red-500/20 border border-red-500/30 p-4 rounded-2xl mb-6 text-center max-w-lg mx-auto animate-pulse">
          <p className="text-red-200 font-semibold text-lg">{error}</p>
        </div>
      )}
      
      {weather && (
        <div className="space-y-6">
          {/* Main Weather Card */}
          <div className="flex flex-col items-center space-y-4 bg-white/10 backdrop-blur-md p-6 sm:p-8 rounded-3xl shadow-xl border border-white/10 relative overflow-hidden">
            {/* Soft background light glow */}
            <div className="absolute -top-24 -left-24 w-48 h-48 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
            
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-wide drop-shadow-sm">
              {weather.name}, {weather.sys.country}
            </h2>
            
            <div className="my-2 transform hover:scale-110 transition-transform duration-300">
              {getWeatherIcon(weather.weather[0].id)}
            </div>
            
            <div className="text-center">
              <p className="text-5xl sm:text-7xl font-black text-white tracking-tight leading-none drop-shadow">
                {Math.round(weather.main.temp)}°C
              </p>
              <p className="text-base sm:text-lg capitalize text-white/80 font-medium mt-2 tracking-wide">
                {weather.weather[0].description}
              </p>
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {/* Feels Like */}
            <div className="bg-white/10 border border-white/10 backdrop-blur-md rounded-2xl p-4 sm:p-5 flex flex-col items-center justify-center shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105">
              <WiThermometer size={32} color="#ffffff" className="text-white/80 mb-2" />
              <span className="text-xs text-white/60 font-medium">Feels Like</span>
              <span className="text-lg sm:text-xl font-bold text-white mt-1">
                {Math.round(weather.main.feels_like)}°C
              </span>
            </div>

            {/* Humidity */}
            <div className="bg-white/10 border border-white/10 backdrop-blur-md rounded-2xl p-4 sm:p-5 flex flex-col items-center justify-center shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105">
              <WiHumidity size={32} color="#ffffff" className="text-white/80 mb-2" />
              <span className="text-xs text-white/60 font-medium">Humidity</span>
              <span className="text-lg sm:text-xl font-bold text-white mt-1">
                {weather.main.humidity}%
              </span>
            </div>

            {/* Wind Speed */}
            <div className="bg-white/10 border border-white/10 backdrop-blur-md rounded-2xl p-4 sm:p-5 flex flex-col items-center justify-center shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105">
              <WiStrongWind size={32} color="#ffffff" className="text-white/80 mb-2" />
              <span className="text-xs text-white/60 font-medium">Wind</span>
              <span className="text-lg sm:text-xl font-bold text-white mt-1">
                {Math.round(weather.wind.speed * 3.6)} km/h
              </span>
            </div>

            {/* Pressure */}
            <div className="bg-white/10 border border-white/10 backdrop-blur-md rounded-2xl p-4 sm:p-5 flex flex-col items-center justify-center shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105">
              <WiBarometer size={32} color="#ffffff" className="text-white/80 mb-2" />
              <span className="text-xs text-white/60 font-medium">Pressure</span>
              <span className="text-lg sm:text-xl font-bold text-white mt-1">
                {weather.main.pressure} hPa
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherResult;