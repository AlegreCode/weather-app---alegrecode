import React, { useState, useEffect } from 'react';
import WeatherForm from './components/WeatherForm';
import WeatherResult from './components/WeatherResult';
import HourlyForecast from './components/HourlyForecast';
import DailyForecast from './components/DailyForecast';
import Footer from './components/Footer';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

function App() {
  const [city, setCity] = useState('Buenos Aires');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);

  const fetchWeather = async (cityName) => {
    if (!cityName) {
      setError('Please enter a city');
      setWeather(null);
      return;
    }

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`
      );
      const data = await response.json();

      if (data.cod !== 200) {
        setError(data.message);
        setWeather(null);
        return;
      }

      setWeather(data);
      setError(null);
    } catch { // Using void operator to ignore error
      setError('Error fetching weather data');
      setWeather(null);
    }
  };

  useEffect(() => {
    fetchWeather('Buenos Aires');
  }, []);

  const getWeather = (e) => {
    e.preventDefault();
    fetchWeather(city);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 to-indigo-900 flex flex-col">
      <div className="flex-grow flex items-center justify-center p-4">
        <div className="bg-white/10 backdrop-blur-lg p-4 sm:p-8 rounded-2xl shadow-2xl w-full max-w-4xl mx-4 sm:mx-0 space-y-6 sm:space-y-8">
          <div className="w-full">
            <h1 className="text-3xl sm:text-4xl font-bold mb-4 text-white/95 text-center">Weather App</h1>
            <WeatherForm city={city} setCity={setCity} getWeather={getWeather} />
            <WeatherResult weather={weather} error={error} />
          </div>
          <div className="w-full">
            {weather && <HourlyForecast lat={weather.coord.lat} lon={weather.coord.lon} />}
          </div>
          <div className="w-full">
            {weather && <DailyForecast lat={weather.coord.lat} lon={weather.coord.lon} />}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default App;