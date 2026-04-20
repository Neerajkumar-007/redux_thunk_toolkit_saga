import { useDispatch, useSelector } from 'react-redux'
import * as api from '../../api/posts'
import { PostsDemo } from '../../components/PostsDemo'
import * as actions from './postsActions'

export function PlainPostsPage() {
  const dispatch = useDispatch()
  const { items, loading, error } = useSelector((s) => s)

  const onGetPosts = async () => {
    dispatch(actions.fetchPostsStart())
    try {
      const posts = await api.fetchPosts()
      dispatch(actions.fetchPostsSuccess(posts))
    } catch (e) {
      dispatch(actions.fetchPostsFailure(e.message || 'GET failed'))
    }
  }

  const onCreatePost = async ({ title, body }) => {
    dispatch(actions.createPostStart())
    try {
      const post = await api.createPost({ title, body })
      dispatch(actions.createPostSuccess(post))
    } catch (e) {
      dispatch(actions.createPostFailure(e.message || 'POST failed'))
    }
  }

  const onUpdatePost = async ({ id, title, body }) => {
    dispatch(actions.updatePostStart())
    try {
      const post = await api.updatePost({ id, title, body })
      dispatch(actions.updatePostSuccess(post))
    } catch (e) {
      dispatch(actions.updatePostFailure(e.message || 'PUT failed'))
    }
  }

  return (
    <PostsDemo
      title="Plain Redux"
      subtitle="Files: postsActions.js → PostsPage.jsx (fetch) → postsReducer.js → store.js."
      posts={items}
      loading={loading}
      error={error}
      onGetPosts={onGetPosts}
      onCreatePost={onCreatePost}
      onUpdatePost={onUpdatePost}
    />
  )
}
