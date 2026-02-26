export default function SearchBar({
  search,
  setSearch,
  category,
  setCategory,
  searchRef,
}) {
  return (
    <div className="search-box">

      <input
        ref={searchRef}
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option>All</option>
        <option>Electronics</option>
        <option>Fashion</option>
        <option>Accessories</option>
      </select>

    </div>
  );
}