/**
 * Store: saga middleware + `postsReducer`. Watchers: `postsSaga.js`. Triggers: `postsActions.js`.
 */
import { legacy_createStore as createStore, applyMiddleware } from 'redux'
import createSagaMiddleware from 'redux-saga'
import { postsReducer } from './postsReducer'
import { postsRootSaga } from './postsSaga'

const sagaMiddleware = createSagaMiddleware()

export const sagaStore = createStore(
  postsReducer,
  applyMiddleware(sagaMiddleware),
)

sagaMiddleware.run(postsRootSaga)
