/**
 * Store: single Redux store for the Toolkit demo.
 * Root reducer key `posts` → see `postsReducer.js`; dispatch thunks from `postsActions.js`.
 */
import { configureStore } from '@reduxjs/toolkit'
import { postsReducer } from './postsReducer'

export const toolkitStore = configureStore({
  reducer: {
    posts: postsReducer,
  },
})
