import { useState, type FormEvent } from 'react'; 
import { Search } from 'lucide-react'; 

interface SearchBarProps {
  onSearch: (city: string) => void;
}

export const SearchBar = ({ onSearch }: SearchBarProps) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSearch(input.trim());
      setInput(''); // Limpia el buscador tras la consulta
    }
  };

  return (
    <form 
      onSubmit={handleSubmit}
      className="relative w-full max-w-md mx-auto group"
    >
      {/* Contenedor con efecto Glassmorphism */}
      <div className="relative flex items-center bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-1 shadow-2xl transition-all duration-300 group-focus-within:ring-2 group-focus-within:ring-white/50">
        
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Busca una ciudad..."
          className="flex-1 bg-transparent border-none outline-none px-4 py-3 text-white placeholder:text-white/60 text-lg"
        />

        <button
          type="submit"
          className="bg-white/30 hover:bg-white/40 text-white p-3 rounded-xl transition-colors cursor-pointer"
        >
          <Search size={24} />
        </button>
      </div>
    </form>
  );
};