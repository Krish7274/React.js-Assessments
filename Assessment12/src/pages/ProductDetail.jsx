import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getProductById } from "../services/api";
import Loader from "../components/Loader";
import ErrorBanner from "../components/ErrorBanner";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const { add } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getProductById(id);
        setProduct(data);
      } catch (e) {
        setError(e?.message || "Failed to load product");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) return <Loader text="Loading product..." />;
  if (error) return <ErrorBanner message={error} />;
  if (!product) return null;

  return (
    <div className="detail card">
      <div className="detail-top">
        <Link to="/" className="link">← Back</Link>
        <span className="chip">{product.category}</span>
      </div>

      <div className="detail-grid">
        <div className="detail-img">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="detail-info">
          <h2>{product.title}</h2>
          <p className="muted">{product.description}</p>

          <div className="detail-actions">
            <p className="price big">${product.price}</p>
            <button className="btn" onClick={() => add(product)}>Add to Cart</button>
            <Link to="/cart" className="btn ghost">Go to Cart</Link>
          </div>
        </div>
      </div>
    </div>
  );
}