import ProductCard from "./ProductCard";

export default function ProductGrid({ products }) {
  return (
    <section className="section">
      <div className="section-head">
        <h2>Recommended for you</h2>
        <p className="muted">Showing {products.length} items</p>
      </div>

      <div className="grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}