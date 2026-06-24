const WeatherForm = ({ city, setCity, getWeather, loading }) => {
  return (
    <form 
      onSubmit={getWeather} 
      className="flex mb-8 rounded-full overflow-hidden shadow-2xl border border-white/20 transform transition-all duration-300 hover:scale-[1.02]"
    >
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Search for a city..."
        disabled={loading}
        className="flex-grow p-4 pl-6 border border-transparent focus:outline-none bg-white/10 text-white placeholder-white/70 backdrop-blur-md transition-all duration-300 focus:bg-white/20 text-base sm:text-lg disabled:opacity-75 disabled:cursor-not-allowed"
      />
      <button
        type="submit"
        disabled={loading}
        className="bg-white/20 hover:bg-white/35 text-white font-semibold py-4 px-6 sm:px-8 transition-all duration-300 flex items-center justify-center space-x-2 active:scale-95 disabled:opacity-75 disabled:cursor-not-allowed"
      >
        {loading ? (
          <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.602 10.602Z" />
          </svg>
        )}
        <span className="hidden sm:inline">Search</span>
      </button>
    </form>
  );
};

export default WeatherForm;