import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Globe2 } from 'lucide-react';
import { api } from '../api/api';
import SearchBar from '../components/SearchBar';
import { LoadingGrid } from '../components/States';

const INTERNATIONAL_SET = new Set([
  'Dubai', 'Singapore', 'London', 'Toronto', 'Berlin', 'San Francisco', 'Sydney', 'Tokyo', 'Amsterdam',
]);

export default function Location() {
  const navigate = useNavigate();
  const [cities, setCities] = useState(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    api.getJobsMeta().then((m) => setCities(m.cities)).catch(() => {});
  }, []);

  const filtered = cities?.filter((c) => c.toLowerCase().includes(query.toLowerCase()));
  const indian = filtered?.filter((c) => !INTERNATIONAL_SET.has(c));
  const international = filtered?.filter((c) => INTERNATIONAL_SET.has(c));

  return (
    <div className="bg-paper min-h-screen pb-16">
      <div className="bg-navy text-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <h1 className="font-display text-3xl font-bold mb-2">Browse by Location</h1>
          <p className="text-paper/70 max-w-xl">Pick a city to see every verified opening there — across India and abroad.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="max-w-md mb-8">
          <SearchBar value={query} onChange={setQuery} onSubmit={() => {}} placeholder="Filter cities…" />
        </div>

        {!cities ? (
          <LoadingGrid count={8} />
        ) : (
          <>
            <Section title="India" icon={<MapPin size={16} />} cities={indian} onPick={(c) => navigate(`/jobs?city=${encodeURIComponent(c)}`)} accent="bg-indigo-brand" />
            <Section title="International" icon={<Globe2 size={16} />} cities={international} onPick={(c) => navigate(`/jobs?city=${encodeURIComponent(c)}`)} accent="bg-marigold" />
          </>
        )}
      </div>
    </div>
  );
}

function Section({ title, icon, cities, onPick, accent }) {
  if (!cities || cities.length === 0) return null;
  return (
    <div className="mb-10">
      <h2 className="font-display font-semibold text-ink mb-4 flex items-center gap-2">{icon} {title} <span className="text-ink/40 text-sm font-normal">({cities.length})</span></h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {cities.map((c) => (
          <button
            key={c}
            onClick={() => onPick(c)}
            className="group bg-white rounded-xl shadow-ticket px-4 py-3.5 text-left hover:-translate-y-0.5 hover:shadow-lg transition-all flex items-center gap-3"
          >
            <span className={`w-2 h-2 rounded-full shrink-0 ${accent}`} />
            <span className="font-medium text-ink text-sm truncate group-hover:text-indigo-brand transition-colors">{c}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
