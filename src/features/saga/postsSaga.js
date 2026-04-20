/**
 * Sagas: side effects (API) for actions in `postsActions.js`; results via `put` to success/failure types.
 */
import { all, call, put, takeLatest } from 'redux-saga/effects'
import * as api from '../../api/posts'
import {
  FETCH_POSTS_REQUEST,
  FETCH_POSTS_SUCCESS,
  FETCH_POSTS_FAILURE,
  CREATE_POST_REQUEST,
  CREATE_POST_SUCCESS,
  CREATE_POST_FAILURE,
  UPDATE_POST_REQUEST,
  UPDATE_POST_SUCCESS,
  UPDATE_POST_FAILURE,
} from './postsActions'

function* fetchPostsWorker() {
  try {
    const posts = yield call(api.fetchPosts)
    yield put({ type: FETCH_POSTS_SUCCESS, payload: posts })
  } catch (e) {
    yield put({
      type: FETCH_POSTS_FAILURE,
      payload: e.message || 'GET failed',
    })
  }
}

function* createPostWorker(action) {
  try {
    const post = yield call(api.createPost, action.payload)
    yield put({ type: CREATE_POST_SUCCESS, payload: post })
  } catch (e) {
    yield put({
      type: CREATE_POST_FAILURE,
      payload: e.message || 'POST failed',
    })
  }
}

function* updatePostWorker(action) {
  try {
    const post = yield call(api.updatePost, action.payload)
    yield put({ type: UPDATE_POST_SUCCESS, payload: post })
  } catch (e) {
    yield put({
      type: UPDATE_POST_FAILURE,
      payload: e.message || 'PUT failed',
    })
  }
}

export function* postsRootSaga() {
  yield all([
    takeLatest(FETCH_POSTS_REQUEST, fetchPostsWorker),
    takeLatest(CREATE_POST_REQUEST, createPostWorker),
    takeLatest(UPDATE_POST_REQUEST, updatePostWorker),
  ])
}
