import { useState, useEffect } from 'react';
import { SearchBar } from './components/SearchBar';
import { WeatherCard } from './components/WeatherCard';
import { WeatherSkeleton } from './components/WeatherSkeleton';
import { RecentSearches } from './components/RecentSearches';
import { getWeatherByCity } from './services/weatherService';

function App() {
  // --- ESTADOS ---
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [recentCities, setRecentCities] = useState<string[]>([]);

  // --- PERSISTENCIA (LocalStorage) ---
  // Cargar historial al iniciar la app
  useEffect(() => {
    const saved = localStorage.getItem('weather-history');
    if (saved) {
      setRecentCities(JSON.parse(saved));
    }
  }, []);

  // --- LÓGICA DE BÚSQUEDA ---
  const handleSearch = async (city: string) => {
    setLoading(true);
    setError(false);
    
    try {
      const data = await getWeatherByCity(city);
      setWeather(data);

      // Actualizar historial sin duplicados (máximo 5 ciudades)
      const cityLower = city.toLowerCase();
      const updatedHistory = [
        cityLower,
        ...recentCities.filter(c => c !== cityLower)
      ].slice(0, 5);

      setRecentCities(updatedHistory);
      localStorage.setItem('weather-history', JSON.stringify(updatedHistory));

    } catch (err) {
      setError(true);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  const clearHistory = () => {
    setRecentCities([]);
    localStorage.removeItem('weather-history');
  };

  // --- UI DINÁMICA ---
  // Cambia el degradado del fondo según la temperatura
  const getBackground = () => {
    if (!weather) return 'from-blue-600 to-indigo-900';
    const temp = weather.main.temp;
    if (temp > 25) return 'from-orange-500 to-red-700'; // Cálido
    if (temp < 10) return 'from-blue-800 to-slate-900'; // Frío
    return 'from-blue-500 to-indigo-800'; // Templado
  };

  return (
    <div className={`min-h-screen w-full bg-linear-to-br ${getBackground()} flex flex-col items-center justify-center p-6 transition-all duration-1000 ease-in-out`}>
      
      {/* Header: Solo se muestra si no hay datos cargados para mantener limpieza */}
      {!weather && !loading && !error && (
         <div className="mb-10 text-center animate-in fade-in zoom-in duration-1000">
            <h1 className="text-6xl font-black text-white mb-2 tracking-tighter">
                Weather<span className="text-blue-300">Hub</span>
            </h1>
            <p className="text-blue-100/70 font-light text-lg">Tu ventana al clima del mundo</p>
         </div>
      )}

      {/* Buscador Principal */}
      <div className="w-full flex flex-col items-center z-10">
        <SearchBar onSearch={handleSearch} />
        
        {/* Historial de búsquedas (solo si no estamos cargando) */}
        {!loading && (
          <RecentSearches 
            cities={recentCities} 
            onCityClick={handleSearch} 
            onClear={clearHistory}
          />
        )}
      </div>

      {/* SECCIÓN DE RESULTADOS */}
      <div className="w-full mt-4">
        {loading && <WeatherSkeleton />}
        
        {error && (
          <div className="mt-8 max-w-md mx-auto text-center animate-bounce">
            <div className="bg-red-500/20 backdrop-blur-md px-6 py-4 rounded-3xl border border-red-500/30 text-red-100">
              <p className="font-bold text-lg">⚠️ ¡Ups!</p>
              <p className="text-sm opacity-80">No encontramos esa ciudad. Prueba con otro nombre.</p>
            </div>
          </div>
        )}

        {weather && !loading && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
            <WeatherCard data={weather} />
          </div>
        )}
      </div>

      {/* Footer minimalista */}
      <footer className="fixed bottom-6 text-white/20 text-xs tracking-widest uppercase">
        Tiven Dev &copy; 2026 • Powered by OpenWeather
      </footer>
      
    </div>
  );
}

export default App;