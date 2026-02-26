import { useEffect, useRef, useState } from "react";
import { productsData } from "./data/products";
import SearchBar from "./components/SearchBar";
import ProductList from "./components/ProductList";

export default function App() {
  const [products] = useState(productsData);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [filtered, setFiltered] = useState(productsData);

  // useRef: auto-focus
  const searchRef = useRef(null);

  useEffect(() => {
    searchRef.current?.focus();
  }, []);

  // useEffect: filter logic
  useEffect(() => {
    let result = products;

    // Search filter
    if (search) {
      result = result.filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Category filter
    if (category !== "All") {
      result = result.filter((p) => p.category === category);
    }

    setFiltered(result);
  }, [search, category, products]);

  return (
    <div className="app">

      <header className="header">
        <div className="container">
          <h1>
            Search<span>Filter</span> App
          </h1>
          <p>Assessment 11 — ReactJS</p>
        </div>
      </header>

      <main className="container">

        <SearchBar
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
          searchRef={searchRef}
        />

        <ProductList products={filtered} />

      </main>

      <footer className="footer">
        <p>Blue & Grey UI • Real-time filtering</p>
      </footer>

    </div>
  );
}