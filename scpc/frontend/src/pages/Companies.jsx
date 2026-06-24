import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../api/api';
import CompanyCard from '../components/CompanyCard';
import SearchBar from '../components/SearchBar';
import Pagination from '../components/Pagination';
import { LoadingGrid, EmptyState, ErrorState } from '../components/States';

export default function Companies() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [industries, setIndustries] = useState([]);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchInput, setSearchInput] = useState(searchParams.get('search') || '');

  const search = searchParams.get('search') || '';
  const industry = searchParams.get('industry') || '';
  const page = parseInt(searchParams.get('page') || '1', 10);

  useEffect(() => {
    api.getIndustries().then(setIndustries).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    api
      .getCompanies({ search, industry, page, limit: 12 })
      .then(setData)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [search, industry, page]);

  function updateParam(key, value) {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    next.set('page', '1');
    setSearchParams(next);
  }

  function handlePageChange(p) {
    const next = new URLSearchParams(searchParams);
    next.set('page', String(p));
    setSearchParams(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="bg-paper min-h-screen">
      <div className="bg-navy text-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <h1 className="font-display text-3xl font-bold mb-2">Companies Directory</h1>
          <p className="text-paper/70">Browse every recruiter that partners with Salman College Placement Cell.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="flex-1">
            <SearchBar
              value={searchInput}
              onChange={setSearchInput}
              onSubmit={() => updateParam('search', searchInput)}
              placeholder="Search by company name or industry…"
            />
          </div>
          <select
            value={industry}
            onChange={(e) => updateParam('industry', e.target.value)}
            className="px-4 py-3 rounded-full border border-ink/10 bg-white text-sm shadow-ticket outline-none focus:border-indigo-brand"
          >
            <option value="">All industries</option>
            {industries.map((ind) => <option key={ind} value={ind}>{ind}</option>)}
          </select>
        </div>

        <p className="text-sm text-ink/60 mb-4">{loading ? 'Loading…' : `${data?.total ?? 0} companies`}</p>

        {loading && <LoadingGrid count={9} />}
        {!loading && error && <ErrorState message={error} />}
        {!loading && !error && data?.companies?.length === 0 && <EmptyState title="No companies found" />}
        {!loading && !error && data?.companies?.length > 0 && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {data.companies.map((c) => (
                <CompanyCard key={c._id} company={c} />
              ))}
            </div>
            <Pagination page={data.page} pages={data.pages} onChange={handlePageChange} />
          </>
        )}
      </div>
    </div>
  );
}
