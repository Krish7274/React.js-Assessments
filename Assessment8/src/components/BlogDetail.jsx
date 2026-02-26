export default function BlogDetail({ post }) {
  return (
    <section className="detail">
      <img className="detail-cover" src={post.cover} alt={post.title} />

      <div className="detail-body">
        <span className="chip big">{post.category}</span>
        <h2>{post.title}</h2>

        <p className="meta">
          By <b>{post.author}</b> • {post.date}
        </p>

        <p className="content">{post.content}</p>
      </div>
    </section>
  );
}