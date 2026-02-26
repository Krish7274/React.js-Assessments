export default function BlogCard({ post, onSelect }) {
  return (
    <article className="card" onClick={() => onSelect(post)}>
      <div className="cover">
        <img src={post.cover} alt={post.title} />
        <span className="chip">{post.category}</span>
      </div>

      <div className="card-body">
        <h3>{post.title}</h3>
        <p className="meta">
          {post.author} • {post.date}
        </p>
        <p className="excerpt">{post.excerpt}</p>

        <button className="btn primary" onClick={(e) => { e.stopPropagation(); onSelect(post); }}>
          Read More →
        </button>
      </div>
    </article>
  );
}