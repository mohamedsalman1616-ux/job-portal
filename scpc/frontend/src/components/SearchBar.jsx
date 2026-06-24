import { Search } from 'lucide-react';

export default function SearchBar({ value, onChange, onSubmit, placeholder, large }) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit?.();
      }}
      className="relative w-full"
    >
      <Search size={large ? 20 : 16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/40" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder || 'Search by job title, company, or skill…'}
        className={`w-full ${large ? 'pl-12 pr-32 py-4 text-base' : 'pl-10 pr-24 py-3 text-sm'} rounded-full border-2 border-transparent bg-white text-ink placeholder:text-ink/40 shadow-ticket focus:border-indigo-brand outline-none`}
      />
      <button
        type="submit"
        className={`absolute right-1.5 top-1/2 -translate-y-1/2 ${large ? 'px-6 py-2.5 text-sm' : 'px-4 py-1.5 text-xs'} rounded-full bg-indigo-brand text-white font-semibold hover:bg-navy transition-colors`}
      >
        Search
      </button>
    </form>
  );
}
