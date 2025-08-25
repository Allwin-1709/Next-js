const BASE_URL = process.env.NEXT_PUBLIC_DUMMY_BASE_URL || 'https://dummyjson.com';

export async function apiFetch(path, options = {}) {
  const url = `${BASE_URL}${path}`;
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };
  const res = await fetch(url, { ...options, headers });
  const data = await res.json();
  if (!res.ok) {
    const message = data?.message || data?.error || res.statusText;
    throw new Error(message);
  }
  return data;
}
