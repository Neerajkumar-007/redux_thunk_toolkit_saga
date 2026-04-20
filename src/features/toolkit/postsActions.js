/**
 * Actions (async): `createAsyncThunk` for API calls.
 * State updates live in `postsReducer.js`; the store is in `store.js`.
 */
import { createAsyncThunk } from '@reduxjs/toolkit'
import * as api from '../../api/posts'

export const fetchPosts = createAsyncThunk(
  'toolkit/posts/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      return await api.fetchPosts()
    } catch (e) {
      return rejectWithValue(e.message || 'GET failed')
    }
  },
)

export const createPost = createAsyncThunk(
  'toolkit/posts/create',
  async ({ title, body }, { rejectWithValue }) => {
    try {
      return await api.createPost({ title, body })
    } catch (e) {
      return rejectWithValue(e.message || 'POST failed')
    }
  },
)

export const updatePost = createAsyncThunk(
  'toolkit/posts/update',
  async ({ id, title, body }, { rejectWithValue }) => {
    try {
      return await api.updatePost({ id, title, body })
    } catch (e) {
      return rejectWithValue(e.message || 'PUT failed')
    }
  },
)
