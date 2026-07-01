import React from 'react';

const WeatherCardParticles = ({ particleType }) => {
  if (!particleType || particleType === 'none') return null;

  return (
    <div className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none z-10">
      {particleType === 'rain' || particleType === 'heavy-rain' ? (
        <div className={`weather-particles-${particleType} absolute inset-0 opacity-40`} />
      ) : null}
      
      {particleType === 'snow' || particleType === 'heavy-snow' ? (
        <div className={`weather-particles-${particleType} absolute inset-0 opacity-60`} />
      ) : null}
      
      {particleType === 'haze' ? (
        <div className="weather-particles-haze absolute inset-0 opacity-30" />
      ) : null}
    </div>
  );
};

export default WeatherCardParticles;
