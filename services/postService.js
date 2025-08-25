import { apiFetch } from '@utils/api';

export async function fetchPostsService({ limit = 10, skip = 0 } = {}) {
  const params = new URLSearchParams({ limit: String(limit), skip: String(skip) });
  return apiFetch(`/posts?${params.toString()}`);
}

export async function fetchPostByIdService(id) {
  return apiFetch(`/posts/${id}`);
}
