interface RecentSearchesProps {
  cities: string[];
  onCityClick: (city: string) => void;
  onClear: () => void;
}

export const RecentSearches = ({ cities, onCityClick, onClear }: RecentSearchesProps) => {
  if (cities.length === 0) return null;

  return (
    <div className="mt-6 w-full max-w-md animate-in fade-in slide-in-from-top-2 duration-700">
      <div className="flex justify-between items-center mb-3 px-2">
        <h3 className="text-white/50 text-xs uppercase tracking-widest font-bold">Recientes</h3>
        <button 
          onClick={onClear}
          className="text-white/30 hover:text-white/60 text-xs transition-colors cursor-pointer"
        >
          Borrar todo
        </button>
      </div>
      
      <div className="flex flex-wrap gap-2">
        {cities.map((city, index) => (
          <button
            key={index}
            onClick={() => onCityClick(city)}
            className="px-4 py-2 bg-white/5 hover:bg-white/15 backdrop-blur-md border border-white/10 rounded-full text-white/80 text-sm transition-all hover:scale-105 active:scale-95 capitalize cursor-pointer"
          >
            {city}
          </button>
        ))}
      </div>
    </div>
  );
};