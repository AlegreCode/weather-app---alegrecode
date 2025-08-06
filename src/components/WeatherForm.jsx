const WeatherForm = ({ city, setCity, getWeather }) => {
  return (
    <form onSubmit={getWeather} className="flex mb-6 rounded-full overflow-hidden shadow-xl transform transition-all duration-300 hover:scale-105">
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter a city"
        className="flex-grow p-3 sm:p-4 border border-transparent rounded-l-md focus:outline-none bg-white/10 text-white placeholder-white/80 backdrop-blur-sm transition-all duration-200"
      />
      <button
        type="submit"
        className="bg-white/10 text-white p-3 sm:p-4 rounded-r-md hover:bg-white/20 transition-all duration-200 hover:shadow-lg active:scale-95"
      >
        Get Weather
      </button>
    </form>
  );
};

export default WeatherForm;