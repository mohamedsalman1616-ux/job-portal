import { Link } from 'react-router-dom';
import { MapPin, Star, Briefcase } from 'lucide-react';

export default function CompanyCard({ company }) {
  return (
    <Link
      to={`/companies/${company._id}`}
      className="group bg-white rounded-2xl shadow-ticket hover:-translate-y-1 hover:shadow-xl transition-all duration-200 p-5 flex flex-col"
    >
      <div className="flex items-center gap-3 mb-3">
        <div
          className="w-12 h-12 rounded-xl grid place-items-center text-white font-display font-bold text-base shrink-0"
          style={{ backgroundColor: company.logoColor }}
        >
          {company.name.slice(0, 2).toUpperCase()}
        </div>
        <div className="min-w-0">
          <h3 className="font-display font-semibold text-ink truncate group-hover:text-indigo-brand transition-colors">{company.name}</h3>
          <p className="text-xs text-ink/55 truncate">{company.industry}</p>
        </div>
      </div>

      <div className="flex items-center gap-4 text-xs text-ink/55 mb-4">
        <span className="flex items-center gap-1"><MapPin size={12} /> {company.headquarters}</span>
        <span className="flex items-center gap-1"><Star size={12} className="text-marigold fill-marigold" /> {company.rating}</span>
      </div>

      <div className="mt-auto flex items-center justify-between pt-3 border-t border-ink/5">
        <span className="text-xs text-ink/50">{company.companySize}</span>
        <span className="flex items-center gap-1 text-xs font-semibold text-emerald-brand">
          <Briefcase size={12} /> {company.openJobs ?? 0} open
        </span>
      </div>
    </Link>
  );
}
