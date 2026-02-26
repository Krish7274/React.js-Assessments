export default function ProductCard({ product }) {
  const { title, price, image, category, rating } = product;

  return (
    <article className="product-card">
      <div className="img-box">
        <img src={image} alt={title} />
      </div>

      <div className="info">
        <span className="chip">{category}</span>
        <h3>{title}</h3>

        <p className="rating">⭐ {rating?.rate} ({rating?.count})</p>

        <p className="price">${price}</p>

        <button className="btn">Add to Cart</button>
      </div>
    </article>
  );
}