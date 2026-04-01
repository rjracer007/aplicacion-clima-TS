import { Sun, Cloud, CloudRain, Wind, Droplets, Thermometer, CloudSnow } from 'lucide-react';

interface WeatherCardProps {
  data: any;
}

export const WeatherCard = ({ data }: WeatherCardProps) => {
  const { name, main, weather, wind, sys } = data;
  const description = weather[0].description;
  const mainWeather = weather[0].main.toLowerCase();

  // Función para elegir el icono según el clima
  const getWeatherIcon = () => {
    if (mainWeather.includes('rain')) return <CloudRain size={80} className="text-blue-300" />;
    if (mainWeather.includes('cloud')) return <Cloud size={80} className="text-gray-300" />;
    if (mainWeather.includes('snow')) return <CloudSnow size={80} className="text-white" />;
    return <Sun size={80} className="text-yellow-400 animate-pulse" />;
  };

  return (
    <div className="w-full max-w-md mx-auto mt-8 p-8 bg-white/10 backdrop-blur-xl rounded-[2.5rem] border border-white/20 shadow-2xl transition-all hover:scale-[1.02] duration-500">
      
      {/* Cabecera: Ciudad y País */}
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold text-white tracking-tight">
          {name}, <span className="text-blue-300">{sys.country}</span>
        </h2>
        <p className="text-blue-100/60 font-medium capitalize">{description}</p>
      </div>

      {/* Cuerpo: Icono y Temperatura */}
      <div className="flex flex-col items-center justify-center mb-8">
        <div className="mb-4 drop-shadow-[0_10px_10px_rgba(255,255,255,0.1)]">
          {getWeatherIcon()}
        </div>
        <div className="relative">
          <span className="text-8xl font-black text-white tracking-tighter">
            {Math.round(main.temp)}
          </span>
          <span className="text-3xl font-light text-blue-200 absolute top-2 -right-8">°C</span>
        </div>
      </div>

      {/* Detalles Extra: Humedad, Viento, Sensación */}
      <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-8">
        <div className="flex flex-col items-center">
          <Thermometer size={20} className="text-blue-300 mb-2" />
          <span className="text-white font-semibold text-sm">{Math.round(main.feels_like)}°</span>
          <span className="text-blue-100/40 text-[10px] uppercase tracking-widest">Sensación</span>
        </div>
        
        <div className="flex flex-col items-center border-x border-white/10 px-4">
          <Droplets size={20} className="text-blue-300 mb-2" />
          <span className="text-white font-semibold text-sm">{main.humidity}%</span>
          <span className="text-blue-100/40 text-[10px] uppercase tracking-widest">Humedad</span>
        </div>

        <div className="flex flex-col items-center">
          <Wind size={20} className="text-blue-300 mb-2" />
          <span className="text-white font-semibold text-sm">{Math.round(wind.speed * 3.6)} km/h</span>
          <span className="text-blue-100/40 text-[10px] uppercase tracking-widest">Viento</span>
        </div>
      </div>
    </div>
  );
};