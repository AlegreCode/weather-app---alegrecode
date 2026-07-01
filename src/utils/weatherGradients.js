export const getWeatherTheme = (weatherId, isNight) => {
  let theme = {
    gradient: 'linear-gradient(135deg, #4da0b0, #d39d38)', // Default
    particleType: 'none',
  };

  if (!weatherId) return theme;
  const idNum = Number(weatherId);

  if (idNum >= 200 && idNum < 300) {
    // Thunderstorm
    theme.gradient = isNight 
      ? 'linear-gradient(135deg, #141e30, #243b55)' // dark purple -> charcoal
      : 'linear-gradient(135deg, #4b6cb7, #182848)';
    theme.particleType = 'heavy-rain';
  } else if (idNum >= 300 && idNum < 600) {
    // Rain / Drizzle
    theme.gradient = isNight
      ? 'linear-gradient(135deg, #2c3e50, #3498db)' // dark blue -> steel
      : 'linear-gradient(135deg, #5C7BA5, #355C7D)'; // blue-gray -> mid blue
    theme.particleType = idNum >= 502 ? 'heavy-rain' : 'rain';
  } else if (idNum >= 600 && idNum < 700) {
    // Snow
    theme.gradient = isNight
      ? 'linear-gradient(135deg, #141E30, #243B55)'
      : 'linear-gradient(135deg, #83a4d4, #b6fbff)'; // light blue -> bluish white
    theme.particleType = idNum >= 602 ? 'heavy-snow' : 'snow';
  } else if (idNum >= 700 && idNum < 800) {
    // Atmosphere (Mist, Fog, Haze)
    theme.gradient = isNight
      ? 'linear-gradient(135deg, #304352, #d7d2cc)'
      : 'linear-gradient(135deg, #f2c94c, #f2994a)'; // warm orange -> coral
    theme.particleType = 'haze';
  } else if (idNum === 800) {
    // Clear
    theme.gradient = isNight
      ? 'linear-gradient(135deg, #0f2027, #203a43, #2c5364)' // night sky
      : 'linear-gradient(135deg, #ff7e5f, #feb47b)'; // sunset-like / sunny orange
    theme.particleType = 'none';
  } else if (idNum > 800) {
    // Clouds
    const isOvercast = idNum >= 803;
    if (isOvercast) {
      theme.gradient = isNight
        ? 'linear-gradient(135deg, #141e30, #243b55)'
        : 'linear-gradient(135deg, #4b6cb7, #182848)';
    } else {
      theme.gradient = isNight
        ? 'linear-gradient(135deg, #2c3e50, #3498db)'
        : 'linear-gradient(135deg, #2980B9, #6DD5FA, #FFFFFF)'; // blue -> light blue
    }
    theme.particleType = 'none';
  }

  return theme;
};
