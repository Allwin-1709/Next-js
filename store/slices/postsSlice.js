import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  total: 0,
  loading: false,
  error: null,
  selected: null,
};

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    fetchPostsRequest(state) { state.loading = true; state.error = null; },
    fetchPostsSuccess(state, action) {
      state.loading = false;
      state.items = action.payload.posts || [];
      state.total = action.payload.total || 0;
    },
    fetchPostsFailure(state, action) { state.loading = false; state.error = action.payload; },
    fetchPostRequest(state) { state.loading = true; state.error = null; state.selected = null; },
    fetchPostSuccess(state, action) { state.loading = false; state.selected = action.payload; },
    fetchPostFailure(state, action) { state.loading = false; state.error = action.payload; },
  },
});

export const {
  fetchPostsRequest, fetchPostsSuccess, fetchPostsFailure,
  fetchPostRequest, fetchPostSuccess, fetchPostFailure
} = postsSlice.actions;

export default postsSlice.reducer;
