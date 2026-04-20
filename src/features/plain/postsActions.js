/**
 * Actions: plain action objects + action creators (sync only).
 * Async runs in `PostsPage.jsx`; reducer in `postsReducer.js`; store in `store.js`.
 */
export const FETCH_POSTS_START = 'plain/posts/FETCH_START'
export const FETCH_POSTS_SUCCESS = 'plain/posts/FETCH_SUCCESS'
export const FETCH_POSTS_FAILURE = 'plain/posts/FETCH_FAILURE'

export const CREATE_POST_START = 'plain/posts/CREATE_START'
export const CREATE_POST_SUCCESS = 'plain/posts/CREATE_SUCCESS'
export const CREATE_POST_FAILURE = 'plain/posts/CREATE_FAILURE'

export const UPDATE_POST_START = 'plain/posts/UPDATE_START'
export const UPDATE_POST_SUCCESS = 'plain/posts/UPDATE_SUCCESS'
export const UPDATE_POST_FAILURE = 'plain/posts/UPDATE_FAILURE'

export function fetchPostsStart() {
  return { type: FETCH_POSTS_START }
}

export function fetchPostsSuccess(posts) {
  return { type: FETCH_POSTS_SUCCESS, payload: posts }
}

export function fetchPostsFailure(message) {
  return { type: FETCH_POSTS_FAILURE, payload: message }
}

export function createPostStart() {
  return { type: CREATE_POST_START }
}

export function createPostSuccess(post) {
  return { type: CREATE_POST_SUCCESS, payload: post }
}

export function createPostFailure(message) {
  return { type: CREATE_POST_FAILURE, payload: message }
}

export function updatePostStart() {
  return { type: UPDATE_POST_START }
}

export function updatePostSuccess(post) {
  return { type: UPDATE_POST_SUCCESS, payload: post }
}

export function updatePostFailure(message) {
  return { type: UPDATE_POST_FAILURE, payload: message }
}
