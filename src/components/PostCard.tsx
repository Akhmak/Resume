import type { Post } from '../data/posts'

interface PostCardProps {
  post: Post
}

export function PostCard({ post }: PostCardProps) {
  return (
    <article className="post-card">
      <h3 className="post-card__title">{post.title}</h3>
      <p className="post-card__meta">
        {post.date} | {post.categories}
      </p>
      <p className="post-card__excerpt">{post.excerpt}</p>
    </article>
  )
}
