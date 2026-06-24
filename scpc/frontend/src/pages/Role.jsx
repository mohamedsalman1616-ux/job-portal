import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Briefcase } from 'lucide-react';
import { api } from '../api/api';
import SearchBar from '../components/SearchBar';
import { LoadingGrid } from '../components/States';
import { colorFromString } from '../utils/format';

export default function Role() {
  const navigate = useNavigate();
  const [roles, setRoles] = useState(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    api.getJobsMeta().then((m) => setRoles(m.roles)).catch(() => {});
  }, []);

  const filtered = roles?.filter((r) => r.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="bg-paper min-h-screen pb-16">
      <div className="bg-navy text-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <h1 className="font-display text-3xl font-bold mb-2">Browse by Role</h1>
          <p className="text-paper/70 max-w-xl">Find every opening for a specific job role, from engineering to operations.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="max-w-md mb-8">
          <SearchBar value={query} onChange={setQuery} onSubmit={() => {}} placeholder="Filter roles…" />
        </div>

        {!roles ? (
          <LoadingGrid count={8} />
        ) : filtered.length === 0 ? (
          <p className="text-ink/55 text-sm">No roles match "{query}".</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((role) => (
              <button
                key={role}
                onClick={() => navigate(`/jobs?role=${encodeURIComponent(role)}`)}
                className="group bg-white rounded-2xl shadow-ticket p-5 text-left hover:-translate-y-1 hover:shadow-lg transition-all flex items-center gap-4"
              >
                <span
                  className="w-10 h-10 rounded-xl grid place-items-center text-white shrink-0"
                  style={{ backgroundColor: colorFromString(role) }}
                >
                  <Briefcase size={17} />
                </span>
                <span className="font-display font-semibold text-ink group-hover:text-indigo-brand transition-colors">{role}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
