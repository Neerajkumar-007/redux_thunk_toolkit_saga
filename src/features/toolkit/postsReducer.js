/**
 * Reducer: pure state updates for posts (list, loading, errors).
 * Listens to thunks from `postsActions.js` via pending / fulfilled / rejected.
 */
import { createReducer } from '@reduxjs/toolkit'
import { fetchPosts, createPost, updatePost } from './postsActions'

const initialState = {
  items: [],
  loading: false,
  error: null,
}

export const postsReducer = createReducer(initialState, (builder) => {
  builder
    .addCase(fetchPosts.pending, (state) => {
      state.loading = true
      state.error = null
    })
    .addCase(fetchPosts.fulfilled, (state, action) => {
      state.loading = false
      state.items = action.payload
    })
    .addCase(fetchPosts.rejected, (state, action) => {
      state.loading = false
      state.error = String(action.payload ?? action.error.message)
    })
    .addCase(createPost.pending, (state) => {
      state.loading = true
      state.error = null
    })
    .addCase(createPost.fulfilled, (state, action) => {
      state.loading = false
      state.items = [action.payload, ...state.items]
    })
    .addCase(createPost.rejected, (state, action) => {
      state.loading = false
      state.error = String(action.payload ?? action.error.message)
    })
    .addCase(updatePost.pending, (state) => {
      state.loading = true
      state.error = null
    })
    .addCase(updatePost.fulfilled, (state, action) => {
      state.loading = false
      const updated = action.payload
      const has = state.items.some((p) => p.id === updated.id)
      if (has) {
        state.items = state.items.map((p) =>
          p.id === updated.id ? { ...p, ...updated } : p,
        )
      } else {
        state.items = [updated, ...state.items]
      }
    })
    .addCase(updatePost.rejected, (state, action) => {
      state.loading = false
      state.error = String(action.payload ?? action.error.message)
    })
})
