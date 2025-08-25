import { takeLatest, call, put } from 'redux-saga/effects';
import {
  fetchPostsRequest, fetchPostsSuccess, fetchPostsFailure,
  fetchPostRequest, fetchPostSuccess, fetchPostFailure
} from '@slices/postsSlice';
import { fetchPostsService, fetchPostByIdService } from '@services/postService';

function* handleFetchPosts(action) {
  try {
    const data = yield call(fetchPostsService, action.payload || {});
    yield put(fetchPostsSuccess(data));
  } catch (err) {
    yield put(fetchPostsFailure(err.message || 'Failed to fetch posts'));
  }
}

function* handleFetchPost(action) {
  try {
    const data = yield call(fetchPostByIdService, action.payload);
    yield put(fetchPostSuccess(data));
  } catch (err) {
    yield put(fetchPostFailure(err.message || 'Failed to fetch post'));
  }
}

export default function* postsSaga() {
  yield takeLatest(fetchPostsRequest.type, handleFetchPosts);
  yield takeLatest(fetchPostRequest.type, handleFetchPost);
}
