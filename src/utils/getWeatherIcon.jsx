import { WiDaySunny, WiCloudy, WiRain, WiSnow, WiThunderstorm, WiFog } from 'weather-icons-react';

export const getWeatherIcon = (weatherId) => {
  if (weatherId >= 200 && weatherId < 300) {
    return <WiThunderstorm size={50} color="#FFD700" className="text-yellow-400" />; // Amarillo para rayos
  }
  if (weatherId >= 300 && weatherId < 600) {
    return <WiRain size={50} color="#00BFFF" className="text-blue-400" />; // Azul claro para lluvia
  }
  if (weatherId >= 600 && weatherId < 700) {
    return <WiSnow size={50} color="#FFFFFF" className="text-white" />; // Blanco para nieve
  }
  if (weatherId >= 700 && weatherId < 800) {
    return <WiFog size={50} color="#87CEEB" className="text-blue-200" />; // Azul cielo para niebla
  }
  if (weatherId === 800) {
    return <WiDaySunny size={50} color="#FFD700" className="text-yellow-400" />; // Amarillo para sol
  }
  if (weatherId > 800) {
    return <WiCloudy size={50} color="#A9A9A9" className="text-gray-400" />; // Gris para nubes
  }
};