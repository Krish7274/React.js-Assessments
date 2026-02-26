export default function Header({
  query,
  setQuery,
  categories,
  activeCategory,
  setActiveCategory,
}) {
  return (
    <header className="header">
      <div className="container header-row">
        <div className="brand">
          <div className="logo">ShopLite</div>
          <span className="tag">UI Clone</span>
        </div>

        <div className="search">
          <span className="search-icon">⌕</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for products, brands and more..."
          />
          <button className="search-btn">Search</button>
        </div>

        <nav className="nav">
          <button className="nav-btn">Sign In</button>
          <button className="nav-btn">Orders</button>
          <button className="cart">
            🛒 <span className="cart-dot" />
          </button>
        </nav>
      </div>

      <div className="container cats">
        {categories.map((c) => (
          <button
            key={c}
            className={`cat ${activeCategory === c ? "active" : ""}`}
            onClick={() => setActiveCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>
    </header>
  );
}