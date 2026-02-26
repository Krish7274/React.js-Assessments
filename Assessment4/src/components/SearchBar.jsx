export default function SearchBar({ query, setQuery, onSearch, loading }) {
  const onSubmit = (e) => {
    e.preventDefault();
    onSearch();
  };

  return (
    <section className="search-wrap card">
      <form className="search" onSubmit={onSubmit}>
        <span className="search-ico" aria-hidden="true">⌕</span>

        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search city (e.g., Surat, Mumbai, London)"
          autoComplete="off"
        />

        <button className="btn primary" type="submit" disabled={loading}>
          {loading ? "Loading…" : "Search"}
        </button>
      </form>
    </section>
  );
}