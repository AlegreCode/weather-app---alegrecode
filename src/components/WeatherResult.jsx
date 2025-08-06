import { getWeatherIcon } from '../utils/getWeatherIcon.jsx';

const WeatherResult = ({ weather, error }) => {
  return (
    <div className="text-white">
      {error && <p className="text-red-500 text-center font-medium text-lg">{error}</p>}
      {weather && (
        <div className="flex flex-col items-center space-y-4 bg-white/10 backdrop-blur-lg p-6 sm:p-8 rounded-2xl shadow-md">
          <h2 className="text-3xl sm:text-4xl font-semibold text-white">{weather.name}</h2>
          <div className="my-4">
            {getWeatherIcon(weather.weather[0].id)}
          </div>
          <p className="text-5xl sm:text-6xl font-bold text-white">{Math.round(weather.main.temp)}°C</p>
          <p className="text-lg sm:text-xl capitalize text-white/90">{weather.weather[0].description}</p>
        </div>
      )}
    </div>
  );
};

export default WeatherResult;