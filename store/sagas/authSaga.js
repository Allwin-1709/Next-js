import { takeLatest, call, put } from 'redux-saga/effects';
import { loginRequest, loginSuccess, loginFailure } from '@slices/authSlice';
import { loginService } from '@services/authService';

function* handleLogin(action) {
  try {
    const data = yield call(loginService, action.payload);
    // persist token in localStorage (client-only)
    if (typeof window !== 'undefined') {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data));
    }
    yield put(loginSuccess(data));
  } catch (err) {
    yield put(loginFailure(err.message || 'Login failed'));
  }
}

export default function* authSaga() {
  yield takeLatest(loginRequest.type, handleLogin);
}
