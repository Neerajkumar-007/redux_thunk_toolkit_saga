import { useDispatch, useSelector } from 'react-redux'
import { PostsDemo } from '../../components/PostsDemo'
import { fetchPosts, createPost, updatePost } from './postsActions'

export function ToolkitPostsPage() {
  const dispatch = useDispatch()
  const { items, loading, error } = useSelector((s) => s.posts)

  return (
    <PostsDemo
      title="Redux Toolkit"
      subtitle="Files: postsActions.js (thunks) → postsReducer.js → store.js."
      posts={items}
      loading={loading}
      error={error}
      onGetPosts={() => dispatch(fetchPosts())}
      onCreatePost={(payload) => dispatch(createPost(payload))}
      onUpdatePost={(payload) => dispatch(updatePost(payload))}
    />
  )
}
