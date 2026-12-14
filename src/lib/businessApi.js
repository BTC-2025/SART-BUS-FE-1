const BASE = 'http://localhost:5000/api/business';

const getToken = () => {
  if (typeof window === 'undefined') return null;
  return (
    localStorage.getItem('business_token') ||
    localStorage.getItem('superadmin_token') ||
    localStorage.getItem('token')
  );
};

const request = async (path, options = {}) => {
  const token = getToken();
  const isForm = options.body instanceof FormData;
  const res = await fetch(`${BASE}${path}`, {
    ...options,
    headers: {
      ...(isForm ? {} : { 'Content-Type': 'application/json' }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });
  const data = await res.json().catch(() => ({}));
  return { data, ok: res.ok, status: res.status };
};

export const businessApi = {
  get: (path) => request(path, { method: 'GET' }),
  post: (path, body) =>
    request(path, {
      method: 'POST',
      body: body instanceof FormData ? body : JSON.stringify(body),
    }),
  put: (path, body) =>
    request(path, { method: 'PUT', body: JSON.stringify(body) }),
  delete: (path) => request(path, { method: 'DELETE' }),
};
