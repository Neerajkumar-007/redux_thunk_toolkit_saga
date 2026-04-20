/**
 * Store: `redux-thunk` middleware + `postsReducer`. Thunks exported from `postsActions.js`.
 */
import { legacy_createStore as createStore, applyMiddleware } from 'redux'
import { thunk } from 'redux-thunk'
import { postsReducer } from './postsReducer'

export const thunkStore = createStore(postsReducer, applyMiddleware(thunk))
