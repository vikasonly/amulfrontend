const configuredApiBase = import.meta.env.VITE_API_BASE;
export const API_BASE = (configuredApiBase || (import.meta.env.DEV
  ? 'http://localhost:5000'
  : '')).replace(/\/+$/, '');

export async function apiFetch(path, opts) {
  let res = await fetch(API_BASE + path, Object.assign({ credentials: 'include' }, opts || {}));
  if (res.status === 401) {
    const r = await fetch(API_BASE + '/api/auth/refresh', { method: 'POST', credentials: 'include' });
    if (r.ok) res = await fetch(API_BASE + path, Object.assign({ credentials: 'include' }, opts || {}));
  }
  return res;
}

export function showToastById(id, msg, ms) {
  const t = document.getElementById(id);
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), ms || 2000);
}

export function submitPayuForm(data) {
  const form = document.createElement('form');
  form.method = 'POST';
  form.action = data.payuUrl;
  const fields = ['key', 'txnid', 'amount', 'productinfo', 'firstname', 'email', 'phone', 'surl', 'furl', 'hash'];
  fields.forEach(field => {
    const input = document.createElement('input');
    input.type = 'hidden';
    input.name = field;
    input.value = data[field] || '';
    form.appendChild(input);
  });
  document.body.appendChild(form);
  form.submit();
}
