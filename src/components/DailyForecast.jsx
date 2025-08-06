import { useState, useEffect } from 'react';
import { getWeatherIcon } from '../utils/getWeatherIcon.jsx';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

const DailyForecast = ({ lat, lon }) => {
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

          // Process 3-hourly data to get daily max/min for the next 5 days
          const dailyData = {};
          data.list.forEach(item => {
            const date = new Date(item.dt * 1000);
            const dateKey = date.toLocaleDateString(); // e.g., "3/15/2023"

            if (!dailyData[dateKey]) {
              dailyData[dateKey] = {
                dt: item.dt,
                temp_max: -Infinity,
                temp_min: Infinity,
                weather_id: item.weather[0].id,
                description: item.weather[0].description,
              };
            }
            dailyData[dateKey].temp_max = Math.max(dailyData[dateKey].temp_max, item.main.temp_max);
            dailyData[dateKey].temp_min = Math.min(dailyData[dateKey].temp_min, item.main.temp_min);
            // For simplicity, we'll keep the weather icon and description from the first entry of the day
          });

          const processedForecast = Object.values(dailyData)
            .sort((a, b) => a.dt - b.dt)
            .slice(0, 5); // Get the next 5 days

          setForecast(processedForecast);
          setError(null);
        } catch { // Using void operator to ignore error
          setError('Error fetching daily forecast data');
          setForecast(null);
        }
      };

      fetchForecast();
    }
  }, [lat, lon]);

  return (
    <div className="text-white p-6 sm:p-8 rounded-2xl bg-white/10 backdrop-blur-lg shadow-xl">
      <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-center text-white">5-Day Forecast</h2>
      {error && (
        <div className="bg-red-500/10 p-4 rounded-lg mb-4">
          <p className="text-red-500 text-center font-medium text-lg">{error}</p>
        </div>
      )}
      {forecast && (
        <div className="space-y-4">
          {forecast.map((item, index) => (
            <div 
              key={index} 
              className="bg-white/15 p-4 sm:p-6 rounded-xl backdrop-blur-lg shadow-md hover:shadow-lg transition-all duration-300 hover:bg-white/20"
            >
              <div className="flex items-center justify-between">
                <div className="flex flex-col items-center">
                  <p className="font-semibold text-white text-base sm:text-lg mb-2">{new Date(item.dt * 1000).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</p>
                  {getWeatherIcon(item.weather_id)}
                </div>
                <div className="flex flex-col items-end">
                  <p className="text-xl sm:text-2xl font-bold text-white mb-1">{Math.round(item.temp_max)}°C / {Math.round(item.temp_min)}°C</p>
                  <p className="capitalize text-white/90 text-xs sm:text-sm">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DailyForecast;