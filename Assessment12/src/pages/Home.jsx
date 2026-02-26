import { useEffect, useState } from "react";
import { getProducts } from "../services/api";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";
import ErrorBanner from "../components/ErrorBanner";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getProducts();
        setProducts(data);
      } catch (e) {
        setError(e?.message || "Failed to load products");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <>
      <div className="hero">
        <h1>
          Premium <span className="grad">Grey & Green</span> Store
        </h1>
        <p className="muted">Assessment 12 — Router + Axios + Context Cart</p>
      </div>

      {loading && <Loader text="Fetching products..." />}
      {error && <ErrorBanner message={error} />}

      {!loading && !error && (
        <section className="grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </section>
      )}
    </>
  );
}