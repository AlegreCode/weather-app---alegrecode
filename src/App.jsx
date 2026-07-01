import React, { useState, useEffect } from 'react';
import WeatherForm from './components/WeatherForm';
import WeatherResult from './components/WeatherResult';
import HourlyForecast from './components/HourlyForecast';
import DailyForecast from './components/DailyForecast';
import Footer from './components/Footer';
import WeatherBackground3D from './WeatherBackground3D';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

const getWeatherBackground = (weather) => {
  if (!weather) return 'from-blue-900 to-indigo-900';
  const weatherId = weather.weather[0].id;
  
  if (weatherId >= 200 && weatherId < 300) {
    return 'from-purple-950 via-indigo-950 to-zinc-900';
  }
  if (weatherId >= 300 && weatherId < 600) {
    return 'from-cyan-900 via-blue-900 to-indigo-950';
  }
  if (weatherId >= 600 && weatherId < 700) {
    return 'from-blue-950 via-slate-800 to-indigo-900';
  }
  if (weatherId >= 700 && weatherId < 800) {
    return 'from-slate-700 via-zinc-800 to-gray-900';
  }
  if (weatherId === 800) {
    return 'from-amber-600 via-sky-700 to-indigo-900';
  }
  if (weatherId > 800) {
    return 'from-slate-700 via-slate-800 to-indigo-950';
  }
  return 'from-blue-900 to-indigo-900';
};

function App() {
  const [city, setCity] = useState('Buenos Aires');
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchWeatherByCoords = async (lat, lon) => {
    setLoading(true);
    setError(null);
    try {
      const [weatherRes, forecastRes] = await Promise.all([
        fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`),
        fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`)
      ]);
      const weatherData = await weatherRes.json();
      const forecastData = await forecastRes.json();

      if (weatherData.cod !== 200) {
        setError(weatherData.message || 'Error fetching weather data');
        setWeather(null);
        setForecast(null);
        return;
      }
      if (forecastData.cod !== '200') {
        setError(forecastData.message || 'Error fetching forecast data');
        setWeather(null);
        setForecast(null);
        return;
      }

      setWeather(weatherData);
      setForecast(forecastData.list);
      setCity(weatherData.name);
    } catch {
      setError('Error fetching weather data');
      setWeather(null);
      setForecast(null);
    } finally {
      setLoading(false);
    }
  };

  const fetchWeatherByCity = async (cityName) => {
    if (!cityName || !cityName.trim()) {
      setError('Please enter a city');
      setWeather(null);
      setForecast(null);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const weatherRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`
      );
      const weatherData = await weatherRes.json();

      if (weatherData.cod !== 200) {
        setError(weatherData.message);
        setWeather(null);
        setForecast(null);
        return;
      }

      const { lat, lon } = weatherData.coord;
      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
      );
      const forecastData = await forecastRes.json();

      if (forecastData.cod !== '200') {
        setError(forecastData.message);
        setWeather(null);
        setForecast(null);
        return;
      }

      setWeather(weatherData);
      setForecast(forecastData.list);
    } catch {
      setError('Error fetching weather data');
      setWeather(null);
      setForecast(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          fetchWeatherByCoords(latitude, longitude);
        },
        () => {
          fetchWeatherByCity('Buenos Aires');
        }
      );
    } else {
      fetchWeatherByCity('Buenos Aires');
    }
  }, []);

  const getWeather = (e) => {
    e.preventDefault();
    fetchWeatherByCity(city);
  };

  const backgroundGradient = getWeatherBackground(weather);

  return (
    <div className="min-h-screen flex flex-col relative">
      <div 
        className={`fixed inset-0 bg-gradient-to-br ${backgroundGradient} transition-all duration-1000`} 
        style={{ zIndex: -2 }} 
      />
      <WeatherBackground3D 
        weatherCode={weather?.weather?.[0]?.id} 
        isNight={weather?.weather?.[0]?.icon?.endsWith('n')} 
      />
      <div className="flex-grow flex items-center justify-center p-4">
        <div className="bg-black/30 backdrop-blur-xl p-4 sm:p-8 rounded-2xl shadow-2xl w-full max-w-4xl mx-4 sm:mx-0 space-y-6 sm:space-y-8 border border-white/15">
          <div className="w-full">
            <h1 className="text-3xl sm:text-4xl font-extrabold mb-6 text-white text-center tracking-wide drop-shadow-md">Weather App</h1>
            <WeatherForm city={city} setCity={setCity} getWeather={getWeather} loading={loading} />
            <WeatherResult weather={weather} forecast={forecast} error={error} loading={loading} timezone={weather?.timezone} />
          </div>
          
          {loading && !weather ? (
            <div className="w-full text-center py-10">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-white mx-auto"></div>
              <p className="text-white mt-4 font-medium">Loading weather data...</p>
            </div>
          ) : (
            <>
              {weather && forecast && (
                <div className="w-full transition-all duration-500 animate-fadeIn">
                  <HourlyForecast forecastList={forecast} loading={loading} />
                </div>
              )}
              {weather && forecast && (
                <div className="w-full transition-all duration-500 animate-fadeIn">
                  <DailyForecast forecastList={forecast} loading={loading} />
                </div>
              )}
            </>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default App;