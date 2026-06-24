export function formatSalary(min, max, currency = 'INR') {
  const symbol = currency === 'USD' ? '$' : currency === 'EUR' ? '€' : '₹';
  const fmt = (n) => {
    if (currency === 'INR') {
      if (n >= 100000) return `${(n / 100000).toFixed(n % 100000 === 0 ? 0 : 1)}L`;
      return n.toLocaleString('en-IN');
    }
    if (n >= 1000) return `${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}k`;
    return n.toString();
  };
  return `${symbol}${fmt(min)} - ${symbol}${fmt(max)} ${currency === 'INR' ? 'p.a.' : '/yr'}`;
}

export function daysLeft(deadline) {
  const diff = new Date(deadline).getTime() - Date.now();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

export function formatDate(date) {
  return new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export const CATEGORY_STYLES = {
  Fresher: { bg: 'bg-emerald-brand/10', text: 'text-emerald-brand', dot: 'bg-emerald-brand' },
  'Walk-in': { bg: 'bg-coral/10', text: 'text-coral', dot: 'bg-coral' },
  International: { bg: 'bg-indigo-brand/10', text: 'text-indigo-brand', dot: 'bg-indigo-brand' },
  Experienced: { bg: 'bg-marigold/15', text: 'text-marigold', dot: 'bg-marigold' },
};

const PALETTE = ['#4338CA', '#0EA5E9', '#F5A623', '#16A34A', '#FF6B6B', '#8B5CF6', '#EC4899', '#14B8A6', '#F97316'];

export function colorFromString(str = '') {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return PALETTE[Math.abs(hash) % PALETTE.length];
}
