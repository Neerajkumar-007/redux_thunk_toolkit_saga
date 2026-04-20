/**
 * Store: `createStore(postsReducer)` — no middleware. See `postsActions.js` / `postsReducer.js`.
 */
import { legacy_createStore as createStore } from 'redux'
import { postsReducer } from './postsReducer'

export const plainStore = createStore(postsReducer)
