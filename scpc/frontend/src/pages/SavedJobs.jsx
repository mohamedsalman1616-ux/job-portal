import { Link } from 'react-router-dom';
import { Bookmark, ArrowRight } from 'lucide-react';
import { useBookmarks } from '../context/BookmarkContext';
import JobCard from '../components/JobCard';

export default function SavedJobs() {
  const { savedJobs, clearAll } = useBookmarks();

  return (
    <div className="bg-paper min-h-screen pb-16">
      <div className="bg-navy text-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="font-display text-3xl font-bold mb-2 flex items-center gap-2">
              <Bookmark size={26} className="text-marigold-light" /> Saved Jobs
            </h1>
            <p className="text-paper/70">Jobs you've bookmarked, stored right here in your browser.</p>
          </div>
          {savedJobs.length > 0 && (
            <button onClick={clearAll} className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-sm font-medium transition-colors">
              Clear all
            </button>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {savedJobs.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-ticket p-12 text-center max-w-lg mx-auto">
            <div className="w-14 h-14 rounded-full bg-marigold/10 grid place-items-center mx-auto mb-4">
              <Bookmark size={24} className="text-marigold" />
            </div>
            <h3 className="font-display font-semibold text-ink mb-1.5">No saved jobs yet</h3>
            <p className="text-sm text-ink/55 mb-6">
              Tap the bookmark icon on any job card to save it here for later — even after you close the tab.
            </p>
            <Link to="/jobs" className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-indigo-brand text-white font-semibold text-sm hover:bg-navy transition-colors">
              Browse jobs <ArrowRight size={15} />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {savedJobs.map((job) => <JobCard key={job._id} job={job} />)}
          </div>
        )}
      </div>
    </div>
  );
}
