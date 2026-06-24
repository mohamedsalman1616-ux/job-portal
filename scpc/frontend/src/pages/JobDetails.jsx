import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  MapPin, Briefcase, Clock, Bookmark, ArrowLeft, CheckCircle2,
  GraduationCap, Wallet, Users, CalendarClock, Building2,
} from 'lucide-react';
import { api } from '../api/api';
import { formatSalary, daysLeft, formatDate, CATEGORY_STYLES, colorFromString } from '../utils/format';
import { useBookmarks } from '../context/BookmarkContext';
import { LoadingGrid, ErrorState } from '../components/States';

export default function JobDetails() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { isSaved, toggleSave } = useBookmarks();

  useEffect(() => {
    setLoading(true);
    api
      .getJob(id)
      .then(setJob)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        <LoadingGrid count={1} />
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <ErrorState message={error || 'Job not found'} />
      </div>
    );
  }

  const style = CATEGORY_STYLES[job.category] || CATEGORY_STYLES.Fresher;
  const left = daysLeft(job.applicationDeadline);
  const saved = isSaved(job._id);

  return (
    <div className="bg-paper min-h-screen pb-16">
      <div className="bg-navy text-paper">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
          <Link to="/jobs" className="inline-flex items-center gap-1.5 text-sm text-paper/70 hover:text-marigold-light mb-5">
            <ArrowLeft size={15} /> Back to all jobs
          </Link>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div
                className="w-16 h-16 rounded-2xl grid place-items-center text-white font-display font-bold text-xl shrink-0"
                style={{ backgroundColor: colorFromString(job.companyName) }}
              >
                {job.companyName.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <h1 className="font-display text-2xl sm:text-3xl font-bold mb-1">{job.title}</h1>
                <Link to={job.company?._id ? `/companies/${job.company._id}` : '/companies'} className="text-marigold-light font-medium hover:underline">
                  {job.companyName}
                </Link>
                <div className="flex flex-wrap items-center gap-4 text-sm text-paper/70 mt-2">
                  <span className="flex items-center gap-1"><MapPin size={14} /> {job.city}{job.isInternational ? `, ${job.country}` : ''}</span>
                  <span className="flex items-center gap-1"><Briefcase size={14} /> {job.workMode}</span>
                  <span className="flex items-center gap-1"><Clock size={14} /> {left > 0 ? `${left} days left to apply` : 'Closing soon'}</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => toggleSave(job)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-full font-semibold text-sm transition-colors ${
                saved ? 'bg-marigold text-navy' : 'bg-white/10 hover:bg-white/20'
              }`}
            >
              <Bookmark size={16} fill={saved ? 'currentColor' : 'none'} /> {saved ? 'Saved' : 'Save Job'}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 mt-6 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
        <div className="space-y-6">
          {/* ticket-style summary strip */}
          <div className="bg-white rounded-2xl shadow-ticket ticket-notch overflow-hidden">
            <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-ink/5">
              <SummaryItem icon={<Wallet size={16} />} label="Salary" value={formatSalary(job.salaryMin, job.salaryMax, job.salaryCurrency)} />
              <SummaryItem icon={<GraduationCap size={16} />} label="Experience" value={job.experience} />
              <SummaryItem icon={<Users size={16} />} label="Vacancies" value={job.vacancies} />
              <SummaryItem icon={<CalendarClock size={16} />} label="Deadline" value={formatDate(job.applicationDeadline)} />
            </div>
            <div className="dashed-divider" />
            <div className="px-5 py-3 flex items-center gap-2 flex-wrap">
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${style.bg} ${style.text}`}>{job.category}</span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-ink/5 text-ink/60">{job.employmentType}</span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-ink/5 text-ink/60">{job.role}</span>
            </div>
          </div>

          <Section title="Job Description">
            <p className="text-ink/75 leading-relaxed">{job.description}</p>
          </Section>

          {job.responsibilities?.length > 0 && (
            <Section title="Key Responsibilities">
              <ul className="space-y-2.5">
                {job.responsibilities.map((r, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-ink/75">
                    <CheckCircle2 size={16} className="text-emerald-brand mt-0.5 shrink-0" /> {r}
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {job.qualifications?.length > 0 && (
            <Section title="Qualifications">
              <ul className="space-y-2.5">
                {job.qualifications.map((q, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-ink/75">
                    <CheckCircle2 size={16} className="text-indigo-brand mt-0.5 shrink-0" /> {q}
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {job.skills?.length > 0 && (
            <Section title="Skills Required">
              <div className="flex flex-wrap gap-2">
                {job.skills.map((s) => (
                  <span key={s} className="px-3 py-1.5 rounded-full bg-marigold/15 text-marigold text-sm font-medium font-mono">{s}</span>
                ))}
              </div>
            </Section>
          )}

          {job.category === 'Walk-in' && job.walkInDetails && (
            <Section title="Walk-in Details" accentClass="border-coral/30 bg-coral/5">
              <p className="text-ink/75 leading-relaxed">{job.walkInDetails}</p>
            </Section>
          )}
        </div>

        <aside className="space-y-5 h-fit lg:sticky lg:top-24">
          <div className="bg-white rounded-2xl shadow-ticket p-5">
            <h3 className="font-display font-semibold text-ink mb-3 flex items-center gap-2">
              <Building2 size={16} className="text-indigo-brand" /> About {job.companyName}
            </h3>
            <p className="text-sm text-ink/65 leading-relaxed mb-4">
              {job.company?.about || `${job.companyName} regularly partners with Salman College Placement Cell to hire talented graduates.`}
            </p>
            {job.company?.industry && (
              <div className="text-xs text-ink/55 space-y-1.5">
                <p><span className="font-semibold text-ink/70">Industry:</span> {job.company.industry}</p>
                <p><span className="font-semibold text-ink/70">Headquarters:</span> {job.company.headquarters}</p>
                <p><span className="font-semibold text-ink/70">Company size:</span> {job.company.companySize}</p>
              </div>
            )}
          </div>

          <a
            href={job.applyLink || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center w-full px-5 py-3.5 rounded-xl bg-marigold text-navy font-display font-bold hover:bg-marigold-light transition-colors shadow-ticket"
          >
            Apply Now →
          </a>
          <p className="text-center text-xs text-ink/45">You'll be redirected to the company's application page.</p>
        </aside>
      </div>
    </div>
  );
}

function SummaryItem({ icon, label, value }) {
  return (
    <div className="px-4 py-4 text-center sm:text-left">
      <p className="flex items-center justify-center sm:justify-start gap-1.5 text-[11px] font-semibold text-ink/45 uppercase tracking-wide mb-1">
        {icon} {label}
      </p>
      <p className="font-mono font-semibold text-ink text-sm">{value}</p>
    </div>
  );
}

function Section({ title, children, accentClass }) {
  return (
    <div className={`bg-white rounded-2xl shadow-ticket p-6 ${accentClass ? `border ${accentClass}` : ''}`}>
      <h3 className="font-display font-semibold text-ink mb-4">{title}</h3>
      {children}
    </div>
  );
}
