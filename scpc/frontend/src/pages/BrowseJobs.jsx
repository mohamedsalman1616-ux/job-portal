import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../api/api';
import JobCard from '../components/JobCard';
import FilterSidebar from '../components/FilterSidebar';
import SearchBar from '../components/SearchBar';
import Pagination from '../components/Pagination';
import { LoadingGrid, EmptyState, ErrorState } from '../components/States';

const CATEGORY_BANNERS = {
  Fresher: {
    title: 'Fresher Jobs',
    subtitle: 'Entry-level roles and graduate programs designed for first-time job seekers.',
    accent: 'bg-emerald-brand',
  },
  'Walk-in': {
    title: 'Walk-in Drives',
    subtitle: 'Direct interview drives — carry your resume and documents, no prior application needed.',
    accent: 'bg-coral',
  },
  International: {
    title: 'International Jobs',
    subtitle: 'Global roles with relocation support across Dubai, Singapore, London, Toronto and more.',
    accent: 'bg-indigo-brand',
  },
  Experienced: {
    title: 'Experienced Hires',
    subtitle: 'Mid-to-senior roles for candidates with proven industry experience.',
    accent: 'bg-marigold',
  },
};

export default function BrowseJobs({ lockCategory }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [meta, setMeta] = useState(null);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchInput, setSearchInput] = useState(searchParams.get('search') || '');

  const filters = useMemo(
    () => ({
      search: searchParams.get('search') || '',
      role: searchParams.get('role') || '',
      city: searchParams.get('city') || '',
      category: lockCategory || searchParams.get('category') || '',
      employmentType: searchParams.get('employmentType') || '',
      workMode: searchParams.get('workMode') || '',
      page: parseInt(searchParams.get('page') || '1', 10),
    }),
    [searchParams, lockCategory]
  );

  useEffect(() => {
    api.getJobsMeta().then(setMeta).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    setError(null);
    api
      .getJobs({ ...filters, limit: 12 })
      .then(setData)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [filters]);

  function updateFilter(key, value) {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    next.set('page', '1');
    setSearchParams(next);
  }

  function clearFilters() {
    const next = new URLSearchParams();
    if (lockCategory) next.set('category', lockCategory);
    setSearchParams(next);
    setSearchInput('');
  }

  function handleSearchSubmit() {
    updateFilter('search', searchInput);
  }

  function handlePageChange(page) {
    const next = new URLSearchParams(searchParams);
    next.set('page', String(page));
    setSearchParams(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const banner = lockCategory ? CATEGORY_BANNERS[lockCategory] : null;

  return (
    <div className="bg-paper min-h-screen">
      {banner ? (
        <div className="bg-navy text-paper">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
            <span className={`inline-block w-10 h-1.5 rounded-full ${banner.accent} mb-3`} />
            <h1 className="font-display text-3xl font-bold mb-2">{banner.title}</h1>
            <p className="text-paper/70 max-w-xl">{banner.subtitle}</p>
          </div>
        </div>
      ) : (
        <div className="bg-navy text-paper">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
            <h1 className="font-display text-3xl font-bold mb-2">Browse Jobs</h1>
            <p className="text-paper/70">Explore every verified opening curated by the Placement Cell.</p>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-6 max-w-2xl">
          <SearchBar
            value={searchInput}
            onChange={setSearchInput}
            onSubmit={handleSearchSubmit}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6">
          <FilterSidebar
            meta={meta}
            filters={filters}
            onChange={updateFilter}
            onClear={clearFilters}
          />

          <div>
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-ink/60">
                {loading ? 'Loading…' : `${data?.total ?? 0} jobs found`}
              </p>
            </div>

            {loading && <LoadingGrid count={9} />}
            {!loading && error && <ErrorState message={error} />}
            {!loading && !error && data?.jobs?.length === 0 && <EmptyState />}
            {!loading && !error && data?.jobs?.length > 0 && (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {data.jobs.map((job) => (
                    <JobCard key={job._id} job={job} />
                  ))}
                </div>
                <Pagination page={data.page} pages={data.pages} onChange={handlePageChange} />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
