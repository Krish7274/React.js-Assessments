import ProductCard from "./ProductCard";

export default function ProductList({ products }) {
  return (
    <section>
      <h2 className="section-title">Trending Products</h2>

      <div className="grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}