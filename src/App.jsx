import { BrowserRouter, NavLink, Navigate, Route, Routes } from 'react-router-dom'
import { Provider } from 'react-redux'
import { plainStore } from './features/plain/store'
import { thunkStore } from './features/thunk/store'
import { toolkitStore } from './features/toolkit/store'
import { sagaStore } from './features/saga/store'
import { PlainPostsPage } from './features/plain/PostsPage'
import { ThunkPostsPage } from './features/thunk/PostsPage'
import { ToolkitPostsPage } from './features/toolkit/PostsPage'
import { SagaPostsPage } from './features/saga/PostsPage'
import './App.css'

const nav = [
  { to: '/plain', label: 'Plain Redux' },
  { to: '/thunk', label: 'Redux Thunk' },
  { to: '/toolkit', label: 'Redux Toolkit' },
  { to: '/saga', label: 'Redux Saga' },
]

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <nav className="app-nav" aria-label="Redux examples">
          <span className="app-nav__brand">Redux demos</span>
          {nav.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                isActive ? 'app-nav__link app-nav__link--active' : 'app-nav__link'
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <main className="app-main">
          <Routes>
            <Route path="/" element={<Navigate to="/plain" replace />} />
            <Route
              path="/plain"
              element={
                <Provider store={plainStore}>
                  <PlainPostsPage />
                </Provider>
              }
            />
            <Route
              path="/thunk"
              element={
                <Provider store={thunkStore}>
                  <ThunkPostsPage />
                </Provider>
              }
            />
            <Route
              path="/toolkit"
              element={
                <Provider store={toolkitStore}>
                  <ToolkitPostsPage />
                </Provider>
              }
            />
            <Route
              path="/saga"
              element={
                <Provider store={sagaStore}>
                  <SagaPostsPage />
                </Provider>
              }
            />
            <Route path="*" element={<Navigate to="/plain" replace />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
