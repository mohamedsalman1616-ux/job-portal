import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Star, Calendar, Users, Globe } from 'lucide-react';
import { api } from '../api/api';
import JobCard from '../components/JobCard';
import { LoadingGrid, ErrorState, EmptyState } from '../components/States';

export default function CompanyDetails() {
  const { id } = useParams();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    api.getCompany(id).then(setResult).catch((err) => setError(err.message)).finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10"><LoadingGrid count={1} /></div>;
  }
  if (error || !result) {
    return <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10"><ErrorState message={error || 'Company not found'} /></div>;
  }

  const { company, jobs } = result;

  return (
    <div className="bg-paper min-h-screen pb-16">
      <div className="bg-navy text-paper">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
          <Link to="/companies" className="inline-flex items-center gap-1.5 text-sm text-paper/70 hover:text-marigold-light mb-5">
            <ArrowLeft size={15} /> Back to companies
          </Link>
          <div className="flex items-center gap-4">
            <div
              className="w-16 h-16 rounded-2xl grid place-items-center text-white font-display font-bold text-xl shrink-0"
              style={{ backgroundColor: company.logoColor }}
            >
              {company.name.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold">{company.name}</h1>
              <p className="text-paper/70">{company.industry}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 mt-6 grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-6">
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-ticket p-6">
            <h3 className="font-display font-semibold text-ink mb-3">About</h3>
            <p className="text-ink/70 leading-relaxed">{company.about}</p>
          </div>

          <div>
            <h3 className="font-display font-semibold text-ink mb-4">Open Positions ({jobs.length})</h3>
            {jobs.length === 0 ? (
              <EmptyState title="No open roles right now" subtitle="Check back soon — this company posts new openings regularly." />
            ) : (
              <div className="grid sm:grid-cols-2 gap-5">
                {jobs.map((job) => <JobCard key={job._id} job={{ ...job, companyName: company.name }} />)}
              </div>
            )}
          </div>
        </div>

        <aside className="bg-white rounded-2xl shadow-ticket p-5 h-fit space-y-4">
          <InfoRow icon={<MapPin size={15} />} label="Headquarters" value={company.headquarters} />
          <InfoRow icon={<Star size={15} />} label="Rating" value={`${company.rating} / 5`} />
          <InfoRow icon={<Calendar size={15} />} label="Founded" value={company.foundedYear} />
          <InfoRow icon={<Users size={15} />} label="Company size" value={company.companySize} />
          {company.website && (
            <InfoRow icon={<Globe size={15} />} label="Website" value={company.website} link />
          )}
        </aside>
      </div>
    </div>
  );
}

function InfoRow({ icon, label, value, link }) {
  return (
    <div className="flex items-start gap-2.5 text-sm">
      <span className="text-indigo-brand mt-0.5">{icon}</span>
      <div>
        <p className="text-ink/45 text-xs uppercase tracking-wide font-semibold">{label}</p>
        {link ? (
          <a href={value} target="_blank" rel="noopener noreferrer" className="text-indigo-brand hover:underline break-all">{value}</a>
        ) : (
          <p className="text-ink font-medium">{value}</p>
        )}
      </div>
    </div>
  );
}
