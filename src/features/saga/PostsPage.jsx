import { useDispatch, useSelector } from 'react-redux'
import { PostsDemo } from '../../components/PostsDemo'
import {
  requestFetchPosts,
  requestCreatePost,
  requestUpdatePost,
} from './postsActions'

export function SagaPostsPage() {
  const dispatch = useDispatch()
  const { items, loading, error } = useSelector((s) => s)

  return (
    <PostsDemo
      title="Redux Saga"
      subtitle="Files: postsActions.js → postsSaga.js (API) → postsReducer.js → store.js."
      posts={items}
      loading={loading}
      error={error}
      onGetPosts={() => dispatch(requestFetchPosts())}
      onCreatePost={(payload) => dispatch(requestCreatePost(payload))}
      onUpdatePost={(payload) => dispatch(requestUpdatePost(payload))}
    />
  )
}
