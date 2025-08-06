import { useState, useEffect } from 'react';
import { getWeatherIcon } from '../utils/getWeatherIcon.jsx';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

const HourlyForecast = ({ lat, lon }) => {
  const [forecast, setForecast] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (lat && lon) {
      const fetchForecast = async () => {
        try {
          const response = await fetch(
            `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
          );
          const data = await response.json();

          if (data.cod !== '200') {
            setError(data.message);
            setForecast(null);
            return;
          }

          setForecast(data.list.slice(0, 5)); // Get the first 5 forecasts
          setError(null);
        } catch { // Using void operator to ignore error
          setError('Error fetching forecast data');
          setForecast(null);
        }
      };

      fetchForecast();
    }
  }, [lat, lon]);

  return (
    <div className="text-white">
      <h2 className="text-3xl sm:text-4xl font-semibold mb-6 text-center text-white">Hourly Forecast</h2>
      {error && <p className="text-red-500 text-center font-medium text-lg">{error}</p>}
      {forecast && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {forecast.map((item, index) => (
            <div key={index} className="flex flex-col items-center bg-white/10 p-4 sm:p-6 rounded-xl backdrop-blur-lg shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105">
              <p className="font-semibold text-white text-base sm:text-lg mb-2">{new Date(item.dt * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
              {getWeatherIcon(item.weather[0].id)}
              <p className="text-xl sm:text-2xl font-bold text-white">{Math.round(item.main.temp)}°C</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HourlyForecast;