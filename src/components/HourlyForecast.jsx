import { getWeatherIcon } from '../utils/getWeatherIcon.jsx';

const HourlyForecast = ({ forecastList }) => {
  if (!forecastList) return null;

  const hourlyData = forecastList.slice(0, 6); // Show the next 6 intervals (18 hours)

  return (
    <div className="text-white">
      <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center text-white drop-shadow">Hourly Forecast</h2>
      <div className="flex overflow-x-auto pb-4 gap-4 snap-x scrollbar-custom justify-start md:justify-center">
        {hourlyData.map((item, index) => (
          <div 
            key={index} 
            className="flex flex-col items-center bg-white/10 p-4 sm:p-5 rounded-2xl backdrop-blur-md shadow-md border border-white/10 hover:border-white/25 hover:bg-white/15 transition-all duration-300 hover:scale-105 min-w-[110px] sm:min-w-[130px] snap-center"
          >
            <p className="font-semibold text-white/90 text-sm sm:text-base mb-2">
              {new Date(item.dt * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </p>
            <div className="my-2 transform hover:rotate-6 transition-transform duration-300">
              {getWeatherIcon(item.weather[0].id)}
            </div>
            <p className="text-xl sm:text-2xl font-extrabold text-white mt-1">
              {Math.round(item.main.temp)}°C
            </p>
            <p className="text-[10px] sm:text-xs text-white/75 capitalize mt-1 text-center truncate max-w-full">
              {item.weather[0].description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HourlyForecast;