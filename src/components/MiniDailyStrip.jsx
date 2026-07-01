import { useMemo } from 'react';
import { getWeatherIcon } from '../utils/getWeatherIcon.jsx';

const MiniDailyStrip = ({ forecastList }) => {
  const processedForecast = useMemo(() => {
    if (!forecastList) return [];

    const dailyData = {};
    forecastList.forEach((item) => {
      const date = new Date(item.dt * 1000);
      const dateKey = date.toLocaleDateString();

      if (!dailyData[dateKey]) {
        dailyData[dateKey] = {
          dt: item.dt,
          weather_id: item.weather[0].id,
          dateObj: date,
        };
      }
    });

    return Object.values(dailyData)
      .sort((a, b) => a.dt - b.dt)
      .slice(0, 5); // 5 days
  }, [forecastList]);

  if (!forecastList || processedForecast.length === 0) return null;

  return (
    <div className="flex justify-between items-center w-full mt-6 pt-4 border-t border-white/20">
      {processedForecast.map((item, index) => {
        const dayStr = item.dateObj.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase();
        return (
          <div key={index} className="flex flex-col items-center space-y-1">
            <span className="text-xs sm:text-sm text-white/80 font-medium">{dayStr}</span>
            <div className="transform hover:scale-110 transition-transform duration-300">
              {getWeatherIcon(item.weather_id, 24)}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default MiniDailyStrip;
