import { Link } from 'react-router-dom';
import { GraduationCap, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-navy-dark text-paper/80 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2.5 mb-3">
            <span className="grid place-items-center w-9 h-9 rounded-lg bg-marigold text-navy">
              <GraduationCap size={18} strokeWidth={2.4} />
            </span>
            <span className="font-display font-bold text-white">Salman College</span>
          </div>
          <p className="text-sm leading-relaxed text-paper/60">
            The official placement portal connecting our students with verified job openings,
            walk-in drives and international opportunities — curated by the Placement Cell.
          </p>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold text-white uppercase tracking-wide mb-3">Explore</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/jobs" className="hover:text-marigold-light transition-colors">Browse Jobs</Link></li>
            <li><Link to="/fresher-jobs" className="hover:text-marigold-light transition-colors">Fresher Jobs</Link></li>
            <li><Link to="/walk-in-jobs" className="hover:text-marigold-light transition-colors">Walk-in Jobs</Link></li>
            <li><Link to="/international-jobs" className="hover:text-marigold-light transition-colors">International Jobs</Link></li>
            <li><Link to="/companies" className="hover:text-marigold-light transition-colors">Companies Directory</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold text-white uppercase tracking-wide mb-3">For Students</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/role" className="hover:text-marigold-light transition-colors">Browse by Role</Link></li>
            <li><Link to="/location" className="hover:text-marigold-light transition-colors">Browse by Location</Link></li>
            <li><Link to="/saved" className="hover:text-marigold-light transition-colors">Saved Jobs</Link></li>
            <li><Link to="/post-job" className="hover:text-marigold-light transition-colors">Post a Job (Recruiters)</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold text-white uppercase tracking-wide mb-3">Placement Cell Office</h4>
          <ul className="space-y-2.5 text-sm">
            <li className="flex items-start gap-2"><MapPin size={16} className="mt-0.5 shrink-0 text-marigold" /> Salman College Campus, Main Block, Room 204</li>
            <li className="flex items-center gap-2"><Phone size={16} className="text-marigold" /> +91 98765 43210</li>
            <li className="flex items-center gap-2"><Mail size={16} className="text-marigold" /> placements@salmancollege.edu</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-paper/50">
          <p>© {new Date().getFullYear()} Salman College Placement Cell. All rights reserved.</p>
          <p className="font-medium text-paper/70">Created by M. Mohamed Salman</p>
        </div>
      </div>
    </footer>
  );
}
