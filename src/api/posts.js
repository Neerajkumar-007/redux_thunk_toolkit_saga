const BASE = 'https://jsonplaceholder.typicode.com/posts'

export async function fetchPosts() {
  const res = await fetch(BASE)
  if (!res.ok) throw new Error(`GET failed: ${res.status}`)
  return res.json()
}

export async function createPost({ title, body, userId = 1 }) {
  const res = await fetch(BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, body, userId }),
  })
  if (!res.ok) throw new Error(`POST failed: ${res.status}`)
  return res.json()
}

export async function updatePost({ id, title, body, userId = 1 }) {
  const res = await fetch(`${BASE}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, title, body, userId }),
  })
  if (!res.ok) throw new Error(`PUT failed: ${res.status}`)
  return res.json()
}
