import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] grid place-items-center px-4 text-center bg-paper">
      <div>
        <div className="w-16 h-16 rounded-full bg-indigo-brand/10 grid place-items-center mx-auto mb-5">
          <Compass size={28} className="text-indigo-brand" />
        </div>
        <p className="font-mono text-xs tracking-[0.2em] text-ink/40 mb-2">ERROR · 404</p>
        <h1 className="font-display text-2xl font-bold text-ink mb-2">This page took a different career path.</h1>
        <p className="text-ink/55 mb-6">The page you're looking for doesn't exist or may have moved.</p>
        <Link to="/" className="inline-flex px-5 py-2.5 rounded-full bg-indigo-brand text-white font-semibold text-sm hover:bg-navy transition-colors">
          Back to home
        </Link>
      </div>
    </div>
  );
}
