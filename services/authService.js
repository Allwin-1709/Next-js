import { apiFetch } from '@utils/api';

export async function loginService({ username, password }) {
  // DummyJSON login returns a token and user
  return apiFetch('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  });
}
