import { SlidersHorizontal, X } from 'lucide-react';

const SELECT_CLASS =
  'w-full px-3 py-2.5 rounded-xl border border-ink/10 bg-paper text-sm text-ink focus:border-indigo-brand focus:ring-1 focus:ring-indigo-brand outline-none';

export default function FilterSidebar({ meta, filters, onChange, onClear }) {
  const activeCount = Object.values(filters).filter(Boolean).length;

  return (
    <aside className="bg-white rounded-2xl shadow-ticket p-5 h-fit lg:sticky lg:top-24">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-semibold text-ink flex items-center gap-2">
          <SlidersHorizontal size={16} className="text-indigo-brand" /> Filters
        </h3>
        {activeCount > 0 && (
          <button onClick={onClear} className="flex items-center gap-1 text-xs font-medium text-coral hover:underline">
            <X size={12} /> Clear ({activeCount})
          </button>
        )}
      </div>

      <div className="space-y-4">
        <Field label="Role">
          <select className={SELECT_CLASS} value={filters.role || ''} onChange={(e) => onChange('role', e.target.value)}>
            <option value="">All roles</option>
            {meta?.roles?.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </Field>

        <Field label="Location / City">
          <select className={SELECT_CLASS} value={filters.city || ''} onChange={(e) => onChange('city', e.target.value)}>
            <option value="">All locations</option>
            {meta?.cities?.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </Field>

        <Field label="Job Category">
          <select className={SELECT_CLASS} value={filters.category || ''} onChange={(e) => onChange('category', e.target.value)}>
            <option value="">All categories</option>
            {meta?.categories?.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </Field>

        <Field label="Employment Type">
          <select className={SELECT_CLASS} value={filters.employmentType || ''} onChange={(e) => onChange('employmentType', e.target.value)}>
            <option value="">All types</option>
            {meta?.employmentTypes?.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </Field>

        <Field label="Work Mode">
          <select className={SELECT_CLASS} value={filters.workMode || ''} onChange={(e) => onChange('workMode', e.target.value)}>
            <option value="">All modes</option>
            {meta?.workModes?.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </Field>
      </div>
    </aside>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-ink/55 uppercase tracking-wide mb-1.5">{label}</label>
      {children}
    </div>
  );
}
