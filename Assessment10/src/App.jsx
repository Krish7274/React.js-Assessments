import { useEffect, useState } from "react";
import { fetchProducts } from "./services/api";
import ProductList from "./components/ProductList";

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // API Fetch using useEffect
  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await fetchProducts();
        setProducts(data);
      } catch (err) {
        setError(err.message || "Something went wrong!");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  return (
    <div className="app">
      <header className="header">
        <div className="container head-row">
          <div>
            <h1 className="title">
              Product<span className="grad">Zone</span>
            </h1>
            <p className="subtitle">Assessment 10 — API Product Listing (React + useEffect)</p>
          </div>
        </div>
      </header>

      <main className="container">
        {loading && (
          <div className="state card">
            <div className="spinner"></div>
            <p>Loading products...</p>
          </div>
        )}

        {error && (
          <div className="state card error">
            <p>⚠️ {error}</p>
          </div>
        )}

        {!loading && !error && <ProductList products={products} />}
      </main>

      <footer className="footer">
        <div className="container">
          <p>UI only • Data from FakeStoreAPI</p>
        </div>
      </footer>
    </div>
  );
}