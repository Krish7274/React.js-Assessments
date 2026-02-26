import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { add } = useCart();

  return (
    <article className="p-card">
      <Link to={`/product/${product.id}`} className="p-img">
        <img src={product.image} alt={product.title} />
      </Link>

      <div className="p-body">
        <span className="chip">{product.category}</span>
        <h3 className="p-title">{product.title}</h3>

        <div className="p-row">
          <p className="price">${product.price}</p>
          <button className="btn" onClick={() => add(product)}>Add</button>
        </div>
      </div>
    </article>
  );
}