import { useDispatch, useSelector } from 'react-redux'
import { PostsDemo } from '../../components/PostsDemo'
import {
  loadPosts,
  createPostThunk,
  updatePostThunk,
} from './postsActions'

export function ThunkPostsPage() {
  const dispatch = useDispatch()
  const { items, loading, error } = useSelector((s) => s)

  return (
    <PostsDemo
      title="Redux Thunk"
      subtitle="Files: postsActions.js (thunks + types) → postsReducer.js → store.js."
      posts={items}
      loading={loading}
      error={error}
      onGetPosts={() => dispatch(loadPosts())}
      onCreatePost={(payload) => dispatch(createPostThunk(payload))}
      onUpdatePost={(payload) => dispatch(updatePostThunk(payload))}
    />
  )
}
