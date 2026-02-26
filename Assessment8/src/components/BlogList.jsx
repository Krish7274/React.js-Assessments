import BlogCard from "./BlogCard";

export default function BlogList({ posts, onSelect }) {
  return (
    <section>
      <h2 className="section-title">Latest Posts</h2>

      <div className="grid">
        {posts.map((post) => (
          <BlogCard key={post.id} post={post} onSelect={onSelect} />
        ))}
      </div>
    </section>
  );
}