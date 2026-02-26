import { useState } from "react";
import { postsData } from "./data/posts";
import BlogList from "./components/BlogList";
import BlogDetail from "./components/BlogDetail";

export default function App() {
  // Store blog data in state
  const [posts] = useState(postsData);

  // Selected post for detail view
  const [selectedPost, setSelectedPost] = useState(null);

  return (
    <div className="app">
      <header className="header">
        <div className="container head-row">
          <div>
            <h1 className="logo">
              Blog<span className="grad">Space</span>
            </h1>
            <p className="subtitle">Assessment 8 - Simple Blog UI (SPA)</p>
          </div>

          {/* Back button only shows in detail view */}
          {selectedPost && (
            <button className="btn ghost" onClick={() => setSelectedPost(null)}>
              ← Back
            </button>
          )}
        </div>
      </header>

      <main className="container">
        {/* Conditional Rendering (List OR Detail) */}
        {!selectedPost ? (
          <BlogList posts={posts} onSelect={setSelectedPost} />
        ) : (
          <BlogDetail post={selectedPost} />
        )}
      </main>

      <footer className="footer">
        <div className="container">
          <p>© {new Date().getFullYear()} BlogSpace — UI only</p>
        </div>
      </footer>
    </div>
  );
}