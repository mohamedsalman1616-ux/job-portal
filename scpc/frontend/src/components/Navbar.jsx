import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Search, Bookmark, Menu, X, GraduationCap } from 'lucide-react';
import { useBookmarks } from '../context/BookmarkContext';

const NAV_LINKS = [
  { to: '/jobs', label: 'Browse Jobs' },
  { to: '/location', label: 'Location' },
  { to: '/role', label: 'Role' },
  { to: '/fresher-jobs', label: 'Fresher Jobs' },
  { to: '/walk-in-jobs', label: 'Walk-in Jobs' },
  { to: '/international-jobs', label: 'International' },
  { to: '/companies', label: 'Companies' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { savedJobs } = useBookmarks();

  function handleSearch(e) {
    e.preventDefault();
    navigate(`/jobs${query.trim() ? `?search=${encodeURIComponent(query.trim())}` : ''}`);
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 bg-navy text-paper shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 gap-4">
          <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
            <span className="grid place-items-center w-10 h-10 rounded-xl bg-marigold text-navy shadow-md group-hover:rotate-6 transition-transform">
              <GraduationCap size={22} strokeWidth={2.4} />
            </span>
            <span className="leading-tight">
              <span className="block font-display font-bold text-base sm:text-lg tracking-tight">Salman College</span>
              <span className="block text-[11px] uppercase tracking-[0.18em] text-marigold-light font-mono">Placement Cell</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1 font-medium text-sm">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg transition-colors ${
                    isActive ? 'bg-white/10 text-marigold-light' : 'text-paper/85 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <form onSubmit={handleSearch} className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-navy/50" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search title, company, skill…"
                className="w-48 lg:w-60 pl-9 pr-3 py-2 rounded-full text-sm bg-white text-ink placeholder:text-ink/40 focus:w-64 transition-all"
              />
            </form>
            <Link
              to="/saved"
              className="relative grid place-items-center w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              aria-label="Saved jobs"
            >
              <Bookmark size={18} />
              {savedJobs.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-coral text-white text-[10px] font-bold rounded-full w-5 h-5 grid place-items-center">
                  {savedJobs.length}
                </span>
              )}
            </Link>
            <Link
              to="/post-job"
              className="px-4 py-2 rounded-full bg-marigold text-navy font-semibold text-sm hover:bg-marigold-light transition-colors whitespace-nowrap"
            >
              Post a Job
            </Link>
          </div>

          <button
            className="lg:hidden grid place-items-center w-10 h-10 rounded-lg hover:bg-white/10"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-navy-dark border-t border-white/10 px-4 pb-4 pt-2 space-y-1">
          <form onSubmit={handleSearch} className="relative mb-3">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-navy/50" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title, company, skill…"
              className="w-full pl-9 pr-3 py-2.5 rounded-full text-sm bg-white text-ink placeholder:text-ink/40"
            />
          </form>
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2.5 rounded-lg text-sm font-medium ${
                  isActive ? 'bg-white/10 text-marigold-light' : 'text-paper/85'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <div className="flex gap-2 pt-2">
            <Link
              to="/saved"
              onClick={() => setOpen(false)}
              className="flex-1 text-center px-3 py-2.5 rounded-lg bg-white/10 text-sm font-medium"
            >
              Saved ({savedJobs.length})
            </Link>
            <Link
              to="/post-job"
              onClick={() => setOpen(false)}
              className="flex-1 text-center px-3 py-2.5 rounded-lg bg-marigold text-navy text-sm font-semibold"
            >
              Post a Job
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
