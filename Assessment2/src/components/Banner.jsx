import { useEffect, useState } from "react";

const slides = [
  {
    title: "Mega Savings Week",
    desc: "Up to 60% off on electronics, fashion & more",
    cta: "Explore Deals",
  },
  {
    title: "New Season Drop",
    desc: "Fresh styles for your everyday look",
    cta: "Shop Fashion",
  },
  {
    title: "Home Essentials",
    desc: "Upgrade your workspace & comfort",
    cta: "Shop Home",
  },
];

export default function Banner() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive((p) => (p + 1) % slides.length), 3500);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="banner">
      <div className="banner-card">
        <div className="banner-left">
          <p className="pill">Limited Time</p>
          <h1>{slides[active].title}</h1>
          <p className="muted">{slides[active].desc}</p>
          <button className="btn-primary">{slides[active].cta}</button>

          <div className="dots">
            {slides.map((_, i) => (
              <button
                key={i}
                className={`dot ${i === active ? "on" : ""}`}
                onClick={() => setActive(i)}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="banner-right">
          <div className="shine" />
          <div className="promo-grid">
            <div className="promo mini">Fast Delivery</div>
            <div className="promo mini">Easy Returns</div>
            <div className="promo big">Top Brands</div>
          </div>
        </div>
      </div>
    </section>
  );
}