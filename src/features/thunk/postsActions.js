/**
 * Actions: action types, sync helpers, and thunk creators (`loadPosts`, etc.).
 * Reducer: `postsReducer.js`. Store: `store.js` (+ `redux-thunk` middleware).
 */
import * as api from '../../api/posts'

export const FETCH_POSTS_START = 'thunk/posts/FETCH_START'
export const FETCH_POSTS_SUCCESS = 'thunk/posts/FETCH_SUCCESS'
export const FETCH_POSTS_FAILURE = 'thunk/posts/FETCH_FAILURE'

export const CREATE_POST_START = 'thunk/posts/CREATE_START'
export const CREATE_POST_SUCCESS = 'thunk/posts/CREATE_SUCCESS'
export const CREATE_POST_FAILURE = 'thunk/posts/CREATE_FAILURE'

export const UPDATE_POST_START = 'thunk/posts/UPDATE_START'
export const UPDATE_POST_SUCCESS = 'thunk/posts/UPDATE_SUCCESS'
export const UPDATE_POST_FAILURE = 'thunk/posts/UPDATE_FAILURE'

function fetchPostsStart() {
  return { type: FETCH_POSTS_START }
}

function fetchPostsSuccess(posts) {
  return { type: FETCH_POSTS_SUCCESS, payload: posts }
}

function fetchPostsFailure(message) {
  return { type: FETCH_POSTS_FAILURE, payload: message }
}

function createPostStart() {
  return { type: CREATE_POST_START }
}

function createPostSuccess(post) {
  return { type: CREATE_POST_SUCCESS, payload: post }
}

function createPostFailure(message) {
  return { type: CREATE_POST_FAILURE, payload: message }
}

function updatePostStart() {
  return { type: UPDATE_POST_START }
}

function updatePostSuccess(post) {
  return { type: UPDATE_POST_SUCCESS, payload: post }
}

function updatePostFailure(message) {
  return { type: UPDATE_POST_FAILURE, payload: message }
}

export function loadPosts() {
  return async (dispatch) => {
    dispatch(fetchPostsStart())
    try {
      const posts = await api.fetchPosts()
      dispatch(fetchPostsSuccess(posts))
    } catch (e) {
      dispatch(fetchPostsFailure(e.message || 'GET failed'))
    }
  }
}

export function createPostThunk({ title, body }) {
  return async (dispatch) => {
    dispatch(createPostStart())
    try {
      const post = await api.createPost({ title, body })
      dispatch(createPostSuccess(post))
    } catch (e) {
      dispatch(createPostFailure(e.message || 'POST failed'))
    }
  }
}

export function updatePostThunk({ id, title, body }) {
  return async (dispatch) => {
    dispatch(updatePostStart())
    try {
      const post = await api.updatePost({ id, title, body })
      dispatch(updatePostSuccess(post))
    } catch (e) {
      dispatch(updatePostFailure(e.message || 'PUT failed'))
    }
  }
}
