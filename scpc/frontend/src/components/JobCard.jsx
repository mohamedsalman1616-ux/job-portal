import { Link } from 'react-router-dom';
import { Bookmark, MapPin, Clock, Briefcase } from 'lucide-react';
import { formatSalary, daysLeft, CATEGORY_STYLES, colorFromString } from '../utils/format';
import { useBookmarks } from '../context/BookmarkContext';

export default function JobCard({ job }) {
  const { isSaved, toggleSave } = useBookmarks();
  const saved = isSaved(job._id);
  const style = CATEGORY_STYLES[job.category] || CATEGORY_STYLES.Fresher;
  const left = daysLeft(job.applicationDeadline);

  return (
    <div className="group relative bg-white rounded-2xl shadow-ticket hover:-translate-y-1 hover:shadow-xl transition-all duration-200 overflow-hidden">
      {/* perforated ticket-stub edge */}
      <div className={`h-1.5 w-full ${style.dot}`} />

      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="w-11 h-11 rounded-xl grid place-items-center text-white font-display font-bold text-sm shrink-0"
              style={{ backgroundColor: colorFromString(job.companyName) }}
            >
              {job.companyName?.slice(0, 2).toUpperCase()}
            </div>
            <div className="min-w-0">
              <h3 className="font-display font-semibold text-ink text-[15px] leading-snug truncate">{job.title}</h3>
              <p className="text-sm text-ink/60 truncate">{job.companyName}</p>
            </div>
          </div>
          <button
            onClick={() => toggleSave(job)}
            aria-label={saved ? 'Remove from saved jobs' : 'Save job'}
            className={`shrink-0 grid place-items-center w-9 h-9 rounded-full transition-colors ${
              saved ? 'bg-marigold/20 text-marigold' : 'bg-ink/5 text-ink/40 hover:text-marigold hover:bg-marigold/10'
            }`}
          >
            <Bookmark size={16} fill={saved ? 'currentColor' : 'none'} />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-ink/55 mb-3">
          <span className="flex items-center gap-1"><MapPin size={13} /> {job.city}{job.isInternational ? `, ${job.country}` : ''}</span>
          <span className="flex items-center gap-1"><Briefcase size={13} /> {job.workMode}</span>
          <span className="flex items-center gap-1"><Clock size={13} /> {left > 0 ? `${left}d left` : 'Closing soon'}</span>
        </div>

        <div className="flex items-center gap-2 mb-4 flex-wrap">
          <span className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${style.bg} ${style.text}`}>{job.category}</span>
          <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-ink/5 text-ink/60">{job.employmentType}</span>
        </div>

        <div className="dashed-divider mb-4" />

        <div className="flex items-center justify-between">
          <span className="font-mono text-sm font-semibold text-ink">{formatSalary(job.salaryMin, job.salaryMax, job.salaryCurrency)}</span>
          <Link
            to={`/jobs/${job._id}`}
            className="text-sm font-semibold text-indigo-brand hover:text-navy transition-colors"
          >
            View details →
          </Link>
        </div>
      </div>
    </div>
  );
}
