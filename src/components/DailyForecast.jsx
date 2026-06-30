import { useMemo } from 'react';
import { getWeatherIcon } from '../utils/getWeatherIcon.jsx';

const DailyForecast = ({ forecastList }) => {
  const processedForecast = useMemo(() => {
    if (!forecastList) return [];

    const dailyData = {};
    forecastList.forEach(item => {
      const date = new Date(item.dt * 1000);
      const dateKey = date.toLocaleDateString();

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
    });

    return Object.values(dailyData)
      .sort((a, b) => a.dt - b.dt)
      .slice(0, 5); // Get the next 5 days
  }, [forecastList]);

  if (!forecastList || processedForecast.length === 0) return null;

  return (
    <div className="text-white p-6 sm:p-8 rounded-2xl bg-black/20 backdrop-blur-md shadow-xl border border-white/10">
      <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center text-white drop-shadow">5-Day Forecast</h2>
      <div className="space-y-4">
        {processedForecast.map((item, index) => (
          <div 
            key={index} 
            className="bg-black/15 p-4 sm:p-5 rounded-xl border border-white/5 hover:border-white/20 backdrop-blur-md shadow-md hover:shadow-lg transition-all duration-300 hover:bg-black/25"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="transform hover:scale-110 transition-transform duration-300">
                  {getWeatherIcon(item.weather_id)}
                </div>
                <div>
                  <p className="font-semibold text-white text-base sm:text-lg">
                    {new Date(item.dt * 1000).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
                  </p>
                  <p className="capitalize text-white/70 text-xs sm:text-sm">{item.description}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xl sm:text-2xl font-extrabold text-white">
                  {Math.round(item.temp_max)}°C
                </p>
                <p className="text-xs sm:text-sm text-white/60">
                  Min: {Math.round(item.temp_min)}°C
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DailyForecast;