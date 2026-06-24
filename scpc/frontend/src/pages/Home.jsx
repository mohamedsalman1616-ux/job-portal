import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, MapPin, Briefcase, Globe2, TrendingUp, ArrowRight } from 'lucide-react';
import { api } from '../api/api';
import SearchBar from '../components/SearchBar';
import StatTicker from '../components/StatTicker';
import JobCard from '../components/JobCard';
import { LoadingGrid } from '../components/States';

const CATEGORY_TILES = [
  {
    to: '/fresher-jobs',
    title: 'Fresher Jobs',
    desc: 'First job? Start here — entry-level drives built for graduates.',
    icon: GraduationCap,
    accent: 'bg-emerald-brand',
  },
  {
    to: '/walk-in-jobs',
    title: 'Walk-in Drives',
    desc: 'No application queue — turn up with your resume and interview directly.',
    icon: Briefcase,
    accent: 'bg-coral',
  },
  {
    to: '/international-jobs',
    title: 'International',
    desc: 'Roles abroad in Dubai, Singapore, London, Toronto and more.',
    icon: Globe2,
    accent: 'bg-indigo-brand',
  },
  {
    to: '/jobs?category=Experienced',
    title: 'Experienced Hires',
    desc: 'Mid-to-senior openings for alumni with a few years under their belt.',
    icon: TrendingUp,
    accent: 'bg-marigold',
  },
];

export default function Home() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [stats, setStats] = useState(null);
  const [featured, setFeatured] = useState(null);

  useEffect(() => {
    api.getJobsStats().then(setStats).catch(() => {});
    api.getJobs({ limit: 6, sort: '-isFeatured -postedDate' }).then((d) => setFeatured(d.jobs)).catch(() => {});
  }, []);

  function handleSearch() {
    navigate(`/jobs${search.trim() ? `?search=${encodeURIComponent(search.trim())}` : ''}`);
  }

  return (
    <div className="bg-paper">
      {/* HERO */}
      <section className="relative bg-navy overflow-hidden">
        <div className="absolute inset-0 opacity-[0.06] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '22px 22px' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-16 sm:pt-20 sm:pb-24">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-marigold-light text-xs font-mono tracking-wide mb-5">
                <GraduationCap size={14} /> SALMAN COLLEGE · OFFICIAL PLACEMENT PORTAL
              </span>
              <h1 className="font-display text-4xl sm:text-5xl font-bold text-white leading-[1.08] mb-5">
                Your next career,<br /> boarding from <span className="text-marigold-light">campus</span>.
              </h1>
              <p className="text-paper/70 text-base sm:text-lg max-w-lg mb-8">
                Every fresher drive, walk-in interview and international posting verified by the
                Placement Cell — searchable in one place, updated daily.
              </p>
              <div className="max-w-xl">
                <SearchBar value={search} onChange={setSearch} onSubmit={handleSearch} large placeholder="Try “React Developer”, “TCS”, or “Bengaluru”…" />
              </div>
              <div className="flex flex-wrap gap-2 mt-4 text-xs text-paper/50">
                <span>Popular:</span>
                {['Software Engineer', 'Data Analyst', 'Walk-in', 'Dubai'].map((t) => (
                  <button key={t} onClick={() => navigate(`/jobs?search=${encodeURIComponent(t)}`)} className="px-2.5 py-1 rounded-full bg-white/5 hover:bg-white/10 transition-colors">
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <StatTicker stats={stats} />
          </div>
        </div>
      </section>

      {/* CATEGORY TILES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-8 sm:-mt-10 relative z-10 pb-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CATEGORY_TILES.map((tile) => {
            const Icon = tile.icon;
            return (
              <Link
                key={tile.title}
                to={tile.to}
                className="group bg-white rounded-2xl shadow-ticket hover:-translate-y-1.5 hover:shadow-xl transition-all duration-200 p-6"
              >
                <div className={`w-11 h-11 rounded-xl grid place-items-center text-white mb-4 ${tile.accent}`}>
                  <Icon size={20} />
                </div>
                <h3 className="font-display font-semibold text-ink mb-1.5">{tile.title}</h3>
                <p className="text-sm text-ink/55 leading-snug mb-3">{tile.desc}</p>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-brand group-hover:gap-2 transition-all">
                  Explore <ArrowRight size={14} />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* FEATURED JOBS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-ink">Freshly posted</h2>
            <p className="text-sm text-ink/55">Newest openings added by the Placement Cell this week.</p>
          </div>
          <Link to="/jobs" className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-indigo-brand hover:gap-2 transition-all">
            View all jobs <ArrowRight size={14} />
          </Link>
        </div>

        {!featured ? (
          <LoadingGrid count={6} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {featured.map((job) => <JobCard key={job._id} job={job} />)}
          </div>
        )}
      </section>

      {/* BROWSE BY LOCATION / ROLE CTA STRIP */}
      <section className="bg-navy-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid sm:grid-cols-2 gap-5">
          <Link to="/location" className="group bg-white/5 hover:bg-white/10 transition-colors rounded-2xl p-6 flex items-center justify-between">
            <div>
              <h3 className="font-display font-semibold text-white mb-1 flex items-center gap-2"><MapPin size={18} className="text-marigold-light" /> Browse by Location</h3>
              <p className="text-sm text-paper/60">Jobs across 40+ cities, from Chennai to Toronto.</p>
            </div>
            <ArrowRight size={18} className="text-paper/40 group-hover:text-marigold-light group-hover:translate-x-1 transition-all" />
          </Link>
          <Link to="/role" className="group bg-white/5 hover:bg-white/10 transition-colors rounded-2xl p-6 flex items-center justify-between">
            <div>
              <h3 className="font-display font-semibold text-white mb-1 flex items-center gap-2"><Briefcase size={18} className="text-marigold-light" /> Browse by Role</h3>
              <p className="text-sm text-paper/60">From Software Engineer to Financial Analyst.</p>
            </div>
            <ArrowRight size={18} className="text-paper/40 group-hover:text-marigold-light group-hover:translate-x-1 transition-all" />
          </Link>
        </div>
      </section>
    </div>
  );
}
