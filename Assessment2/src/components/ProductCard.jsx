import { useState } from "react";

const formatINR = (n) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(n);

export default function ProductCard({ product }) {
  const { title, brand, price, mrp, rating, badge, img } = product;
  const [liked, setLiked] = useState(false);

  const off = Math.round(((mrp - price) / mrp) * 100);

  return (
    <article className="card">
      <div className="card-top">
        <span className="badge">{badge}</span>

        <button className="like" onClick={() => setLiked((p) => !p)} aria-label="like">
          {liked ? "♥" : "♡"}
        </button>
      </div>

      <div className="img-wrap">
        <img src={img} alt={title} loading="lazy" />
      </div>

      <div className="card-body">
        <p className="brand">{brand}</p>
        <h3 className="title">{title}</h3>

        <div className="meta">
          <span className="rating">⭐ {rating}</span>
          <span className="off">{off}% OFF</span>
        </div>

        <div className="price">
          <span className="now">{formatINR(price)}</span>
          <span className="mrp">{formatINR(mrp)}</span>
        </div>

        <div className="actions">
          <button className="btn-outline">Add to Cart</button>
          <button className="btn-primary">Buy Now</button>
        </div>
      </div>
    </article>
  );
}