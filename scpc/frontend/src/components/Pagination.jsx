export default function Pagination({ page, pages, onChange }) {
  if (pages <= 1) return null;

  const pageNumbers = [];
  const start = Math.max(1, page - 2);
  const end = Math.min(pages, start + 4);
  for (let i = start; i <= end; i++) pageNumbers.push(i);

  return (
    <div className="flex items-center justify-center gap-1.5 mt-8 flex-wrap">
      <button
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
        className="px-3 py-2 rounded-lg text-sm font-medium bg-white shadow-ticket disabled:opacity-40 disabled:cursor-not-allowed hover:bg-ink/5"
      >
        Prev
      </button>
      {pageNumbers.map((n) => (
        <button
          key={n}
          onClick={() => onChange(n)}
          className={`w-9 h-9 rounded-lg text-sm font-semibold ${
            n === page ? 'bg-indigo-brand text-white' : 'bg-white shadow-ticket hover:bg-ink/5'
          }`}
        >
          {n}
        </button>
      ))}
      <button
        disabled={page >= pages}
        onClick={() => onChange(page + 1)}
        className="px-3 py-2 rounded-lg text-sm font-medium bg-white shadow-ticket disabled:opacity-40 disabled:cursor-not-allowed hover:bg-ink/5"
      >
        Next
      </button>
    </div>
  );
}
