import './PostsDemo.css'

export function PostsDemo({
  title,
  subtitle,
  posts,
  loading,
  error,
  onGetPosts,
  onCreatePost,
  onUpdatePost,
}) {
  const handleCreate = (e) => {
    e.preventDefault()
    const fd = new FormData(e.target)
    onCreatePost({
      title: fd.get('title') || 'New post',
      body: fd.get('body') || 'Body text',
    })
    e.target.reset()
  }

  const handleUpdate = (e) => {
    e.preventDefault()
    const fd = new FormData(e.target)
    const id = parseInt(String(fd.get('id')), 10)
    if (!Number.isFinite(id) || id < 1) return
    onUpdatePost({
      id,
      title: fd.get('title') || 'Updated title',
      body: fd.get('body') || 'Updated body',
    })
    e.target.reset()
  }

  return (
    <div className="posts-demo">
      <header className="posts-demo__header">
        <h1>{title}</h1>
        {subtitle && <p className="posts-demo__subtitle">{subtitle}</p>}
      </header>

      <div className="posts-demo__toolbar">
        <button type="button" onClick={onGetPosts} disabled={loading}>
          {loading ? 'Loading…' : 'GET posts'}
        </button>
      </div>

      {error && <p className="posts-demo__error">{error}</p>}

      <div className="posts-demo__forms">
        <form className="posts-demo__form" onSubmit={handleCreate}>
          <h2>POST (create)</h2>
          <input name="title" placeholder="Title" />
          <textarea name="body" placeholder="Body" rows={2} />
          <button type="submit" disabled={loading}>
            Create post
          </button>
        </form>

        <form className="posts-demo__form" onSubmit={handleUpdate}>
          <h2>PUT (update by id)</h2>
          <input name="id" type="number" min={1} placeholder="Post id (e.g. 1)" />
          <input name="title" placeholder="New title" />
          <textarea name="body" placeholder="New body" rows={2} />
          <button type="submit" disabled={loading}>
            Update post
          </button>
        </form>
      </div>

      <section className="posts-demo__list">
        <h2>Posts ({posts.length})</h2>
        <ul>
          {posts.slice(0, 15).map((p) => (
            <li key={p.id}>
              <strong>{p.id}.</strong> {p.title}
            </li>
          ))}
        </ul>
        {posts.length > 15 && (
          <p className="posts-demo__hint">Showing first 15 of {posts.length}.</p>
        )}
      </section>
    </div>
  )
}
