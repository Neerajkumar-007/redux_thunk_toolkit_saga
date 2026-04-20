/**
 * Reducer: updates `items`, `loading`, `error` from plain action types.
 * Action types/creators: `postsActions.js`. Store: `store.js`.
 */
import {
  FETCH_POSTS_START,
  FETCH_POSTS_SUCCESS,
  FETCH_POSTS_FAILURE,
  CREATE_POST_START,
  CREATE_POST_SUCCESS,
  CREATE_POST_FAILURE,
  UPDATE_POST_START,
  UPDATE_POST_SUCCESS,
  UPDATE_POST_FAILURE,
} from './postsActions'

const initialState = {
  items: [],
  loading: false,
  error: null,
}

export function postsReducer(state = initialState, action) {
  switch (action.type) {
    case FETCH_POSTS_START:
    case CREATE_POST_START:
    case UPDATE_POST_START:
      return { ...state, loading: true, error: null }

    case FETCH_POSTS_SUCCESS:
      return { ...state, loading: false, items: action.payload, error: null }

    case CREATE_POST_SUCCESS:
      return {
        ...state,
        loading: false,
        items: [action.payload, ...state.items],
        error: null,
      }

    case UPDATE_POST_SUCCESS: {
      const updated = action.payload
      const has = state.items.some((p) => p.id === updated.id)
      const items = has
        ? state.items.map((p) =>
            p.id === updated.id ? { ...p, ...updated } : p,
          )
        : [updated, ...state.items]
      return {
        ...state,
        loading: false,
        items,
        error: null,
      }
    }

    case FETCH_POSTS_FAILURE:
    case CREATE_POST_FAILURE:
    case UPDATE_POST_FAILURE:
      return { ...state, loading: false, error: action.payload }

    default:
      return state
  }
}
