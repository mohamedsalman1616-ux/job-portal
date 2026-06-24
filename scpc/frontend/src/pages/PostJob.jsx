import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Briefcase } from 'lucide-react';
import { api } from '../api/api';

const INPUT = 'w-full px-4 py-2.5 rounded-xl border border-ink/15 bg-white text-sm text-ink focus:border-indigo-brand focus:ring-1 focus:ring-indigo-brand outline-none';
const LABEL = 'block text-sm font-semibold text-ink/70 mb-1.5';

const initialForm = {
  title: '',
  companyName: '',
  industry: '',
  role: '',
  category: 'Fresher',
  employmentType: 'Full-time',
  workMode: 'On-site',
  city: '',
  country: 'India',
  description: '',
  responsibilities: '',
  qualifications: '',
  skills: '',
  experience: 'Freshers welcome',
  salaryMin: '',
  salaryMax: '',
  salaryCurrency: 'INR',
  applicationDeadline: '',
  vacancies: 1,
  applyLink: '',
  walkInDetails: '',
};

export default function PostJob() {
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  function update(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const payload = {
        ...form,
        isInternational: form.category === 'International',
        responsibilities: splitLines(form.responsibilities),
        qualifications: splitLines(form.qualifications),
        skills: splitCommas(form.skills),
        salaryMin: Number(form.salaryMin),
        salaryMax: Number(form.salaryMax),
        vacancies: Number(form.vacancies) || 1,
      };
      const created = await api.createJob(payload);
      setSuccess(created);
      setForm(initialForm);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (success) {
    return (
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-20 text-center">
        <div className="w-16 h-16 rounded-full bg-emerald-brand/10 grid place-items-center mx-auto mb-5">
          <CheckCircle2 size={32} className="text-emerald-brand" />
        </div>
        <h1 className="font-display text-2xl font-bold text-ink mb-2">Job posted successfully!</h1>
        <p className="text-ink/60 mb-6">"{success.title}" at {success.companyName} is now live on the portal.</p>
        <div className="flex items-center justify-center gap-3">
          <button onClick={() => navigate(`/jobs/${success._id}`)} className="px-5 py-2.5 rounded-full bg-indigo-brand text-white font-semibold text-sm">
            View job
          </button>
          <button onClick={() => setSuccess(null)} className="px-5 py-2.5 rounded-full bg-ink/5 text-ink font-semibold text-sm">
            Post another
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-paper min-h-screen pb-16">
      <div className="bg-navy text-paper">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-xs font-mono mb-3">
            <Briefcase size={13} /> FOR RECRUITERS
          </span>
          <h1 className="font-display text-3xl font-bold mb-2">Post a Job</h1>
          <p className="text-paper/70 max-w-xl">List an opening for Salman College students. Submissions go live on the portal instantly.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {error && (
          <div className="bg-coral/10 border border-coral/30 text-coral text-sm rounded-xl px-4 py-3">{error}</div>
        )}

        <FormCard title="Basic Information">
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Job Title" required>
              <input required className={INPUT} value={form.title} onChange={(e) => update('title', e.target.value)} placeholder="e.g. Software Engineer - Fresher Hiring" />
            </Field>
            <Field label="Company Name" required>
              <input required className={INPUT} value={form.companyName} onChange={(e) => update('companyName', e.target.value)} placeholder="e.g. NovaTechnologies" />
            </Field>
            <Field label="Role" required>
              <input required className={INPUT} value={form.role} onChange={(e) => update('role', e.target.value)} placeholder="e.g. Software Engineer" />
            </Field>
            <Field label="Industry">
              <input className={INPUT} value={form.industry} onChange={(e) => update('industry', e.target.value)} placeholder="e.g. Information Technology" />
            </Field>
          </div>
        </FormCard>

        <FormCard title="Classification">
          <div className="grid sm:grid-cols-3 gap-4">
            <Field label="Category" required>
              <select required className={INPUT} value={form.category} onChange={(e) => update('category', e.target.value)}>
                {['Fresher', 'Walk-in', 'International', 'Experienced'].map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </Field>
            <Field label="Employment Type" required>
              <select required className={INPUT} value={form.employmentType} onChange={(e) => update('employmentType', e.target.value)}>
                {['Full-time', 'Part-time', 'Internship', 'Contract'].map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </Field>
            <Field label="Work Mode" required>
              <select required className={INPUT} value={form.workMode} onChange={(e) => update('workMode', e.target.value)}>
                {['On-site', 'Remote', 'Hybrid'].map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </Field>
            <Field label="City" required>
              <input required className={INPUT} value={form.city} onChange={(e) => update('city', e.target.value)} placeholder="e.g. Bengaluru / Dubai" />
            </Field>
            <Field label="Country">
              <input className={INPUT} value={form.country} onChange={(e) => update('country', e.target.value)} placeholder="e.g. India" />
            </Field>
            <Field label="Experience">
              <input className={INPUT} value={form.experience} onChange={(e) => update('experience', e.target.value)} placeholder="e.g. Freshers welcome / 2-5 years" />
            </Field>
          </div>
        </FormCard>

        <FormCard title="Description">
          <Field label="Job Description" required>
            <textarea required rows={4} className={INPUT} value={form.description} onChange={(e) => update('description', e.target.value)} placeholder="Brief overview of the role…" />
          </Field>
          <Field label="Responsibilities (one per line)">
            <textarea rows={4} className={INPUT} value={form.responsibilities} onChange={(e) => update('responsibilities', e.target.value)} placeholder={'Write clean code\nCollaborate with the team\n…'} />
          </Field>
          <Field label="Qualifications (one per line)">
            <textarea rows={3} className={INPUT} value={form.qualifications} onChange={(e) => update('qualifications', e.target.value)} placeholder={'B.E/B.Tech in any stream\nMinimum 60% aggregate\n…'} />
          </Field>
          <Field label="Skills (comma separated)">
            <input className={INPUT} value={form.skills} onChange={(e) => update('skills', e.target.value)} placeholder="React, Node.js, MongoDB" />
          </Field>
        </FormCard>

        <FormCard title="Compensation & Logistics">
          <div className="grid sm:grid-cols-3 gap-4">
            <Field label="Salary Min" required>
              <input required type="number" className={INPUT} value={form.salaryMin} onChange={(e) => update('salaryMin', e.target.value)} placeholder="400000" />
            </Field>
            <Field label="Salary Max" required>
              <input required type="number" className={INPUT} value={form.salaryMax} onChange={(e) => update('salaryMax', e.target.value)} placeholder="600000" />
            </Field>
            <Field label="Currency">
              <select className={INPUT} value={form.salaryCurrency} onChange={(e) => update('salaryCurrency', e.target.value)}>
                <option value="INR">INR</option>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
              </select>
            </Field>
            <Field label="Application Deadline" required>
              <input required type="date" className={INPUT} value={form.applicationDeadline} onChange={(e) => update('applicationDeadline', e.target.value)} />
            </Field>
            <Field label="Vacancies">
              <input type="number" min={1} className={INPUT} value={form.vacancies} onChange={(e) => update('vacancies', e.target.value)} />
            </Field>
            <Field label="Apply Link">
              <input className={INPUT} value={form.applyLink} onChange={(e) => update('applyLink', e.target.value)} placeholder="https://…" />
            </Field>
          </div>
          {form.category === 'Walk-in' && (
            <Field label="Walk-in Details">
              <textarea rows={3} className={INPUT} value={form.walkInDetails} onChange={(e) => update('walkInDetails', e.target.value)} placeholder="Venue, date, time, documents to carry…" />
            </Field>
          )}
        </FormCard>

        <button
          type="submit"
          disabled={submitting}
          className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-marigold text-navy font-display font-bold hover:bg-marigold-light transition-colors shadow-ticket disabled:opacity-50"
        >
          {submitting ? 'Posting…' : 'Post Job'}
        </button>
      </form>
    </div>
  );
}

function splitLines(str) {
  return str.split('\n').map((s) => s.trim()).filter(Boolean);
}
function splitCommas(str) {
  return str.split(',').map((s) => s.trim()).filter(Boolean);
}

function FormCard({ title, children }) {
  return (
    <div className="bg-white rounded-2xl shadow-ticket p-6 space-y-4">
      <h3 className="font-display font-semibold text-ink">{title}</h3>
      {children}
    </div>
  );
}

function Field({ label, required, children }) {
  return (
    <div>
      <label className={LABEL}>{label}{required && <span className="text-coral"> *</span>}</label>
      {children}
    </div>
  );
}
