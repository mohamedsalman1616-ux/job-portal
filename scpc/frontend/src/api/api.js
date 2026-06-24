const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: 'Request failed' }));
    throw new Error(err.message || `Request failed with status ${res.status}`);
  }
  return res.json();
}

function buildQuery(params = {}) {
  const query = Object.entries(params)
    .filter(([, v]) => v !== undefined && v !== null && v !== '')
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join('&');
  return query ? `?${query}` : '';
}

export const api = {
  getJobs: (params) => request(`/jobs${buildQuery(params)}`),
  getJob: (id) => request(`/jobs/${id}`),
  createJob: (data) => request('/jobs', { method: 'POST', body: JSON.stringify(data) }),
  getJobsMeta: () => request('/jobs/meta'),
  getJobsStats: () => request('/jobs/stats'),
  getCompanies: (params) => request(`/companies${buildQuery(params)}`),
  getCompany: (id) => request(`/companies/${id}`),
  getIndustries: () => request('/companies/industries'),
};
