export const getLocalTime = (timezoneOffsetSeconds) => {
  if (timezoneOffsetSeconds === undefined) return { time: '', dateString: '' };

  // Create a date object for the current UTC time
  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  
  // Calculate local time using the provided offset
  const localDate = new Date(utc + timezoneOffsetSeconds * 1000);

  // Format time (HH:MM)
  const time = localDate.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  });

  // Format date (MON 06-30)
  const weekday = localDate.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase();
  const month = String(localDate.getMonth() + 1).padStart(2, '0');
  const day = String(localDate.getDate()).padStart(2, '0');
  const dateString = `${weekday} ${month}-${day}`;

  return { time, dateString };
};
