/**
 * Actions: request action creators UI dispatches; success/failure are dispatched from `postsSaga.js`.
 * Reducer: `postsReducer.js`. Store + saga run: `store.js`.
 */
export const FETCH_POSTS_REQUEST = 'saga/posts/FETCH_REQUEST'
export const FETCH_POSTS_SUCCESS = 'saga/posts/FETCH_SUCCESS'
export const FETCH_POSTS_FAILURE = 'saga/posts/FETCH_FAILURE'

export const CREATE_POST_REQUEST = 'saga/posts/CREATE_REQUEST'
export const CREATE_POST_SUCCESS = 'saga/posts/CREATE_SUCCESS'
export const CREATE_POST_FAILURE = 'saga/posts/CREATE_FAILURE'

export const UPDATE_POST_REQUEST = 'saga/posts/UPDATE_REQUEST'
export const UPDATE_POST_SUCCESS = 'saga/posts/UPDATE_SUCCESS'
export const UPDATE_POST_FAILURE = 'saga/posts/UPDATE_FAILURE'

export function requestFetchPosts() {
  return { type: FETCH_POSTS_REQUEST }
}

export function requestCreatePost(payload) {
  return { type: CREATE_POST_REQUEST, payload }
}

export function requestUpdatePost(payload) {
  return { type: UPDATE_POST_REQUEST, payload }
}
