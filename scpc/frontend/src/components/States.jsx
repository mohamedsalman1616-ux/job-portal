import { SearchX, AlertTriangle } from 'lucide-react';

export function LoadingGrid({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="bg-white rounded-2xl shadow-ticket p-5 animate-pulse h-56">
          <div className="flex gap-3 mb-4">
            <div className="w-11 h-11 rounded-xl bg-ink/10" />
            <div className="flex-1 space-y-2 pt-1">
              <div className="h-3 bg-ink/10 rounded w-3/4" />
              <div className="h-2.5 bg-ink/10 rounded w-1/2" />
            </div>
          </div>
          <div className="h-2.5 bg-ink/10 rounded w-full mb-2" />
          <div className="h-2.5 bg-ink/10 rounded w-2/3 mb-6" />
          <div className="h-2.5 bg-ink/10 rounded w-1/3" />
        </div>
      ))}
    </div>
  );
}

export function EmptyState({ title = 'No results found', subtitle = 'Try adjusting your filters or search terms.' }) {
  return (
    <div className="bg-white rounded-2xl shadow-ticket p-12 text-center">
      <div className="w-14 h-14 rounded-full bg-ink/5 grid place-items-center mx-auto mb-4">
        <SearchX size={24} className="text-ink/40" />
      </div>
      <h3 className="font-display font-semibold text-ink mb-1">{title}</h3>
      <p className="text-sm text-ink/55">{subtitle}</p>
    </div>
  );
}

export function ErrorState({ message }) {
  return (
    <div className="bg-coral/5 border border-coral/20 rounded-2xl p-8 text-center">
      <div className="w-12 h-12 rounded-full bg-coral/10 grid place-items-center mx-auto mb-3">
        <AlertTriangle size={20} className="text-coral" />
      </div>
      <h3 className="font-display font-semibold text-ink mb-1">Something went wrong</h3>
      <p className="text-sm text-ink/60">{message || 'Please check your connection and try again.'}</p>
    </div>
  );
}
