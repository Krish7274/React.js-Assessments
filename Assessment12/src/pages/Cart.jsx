import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { items, total, count, inc, dec, remove, clear } = useCart();

  if (items.length === 0) {
    return (
      <div className="state card">
        <h2>Your Cart</h2>
        <p className="muted">Cart is empty.</p>
        <Link to="/" className="btn">Shop Now</Link>
      </div>
    );
  }

  return (
    <div className="cart">
      <div className="cart-head">
        <h2>Your Cart</h2>
        <p className="muted">{count} item(s)</p>
      </div>

      <div className="cart-list">
        {items.map((i) => (
          <div key={i.id} className="cart-item card">
            <div className="cart-left">
              <img src={i.image} alt={i.title} />
              <div>
                <h3 className="cart-title">{i.title}</h3>
                <p className="muted">${i.price} each</p>
              </div>
            </div>

            <div className="cart-right">
              <div className="qty">
                <button className="btn mini ghost" onClick={() => dec(i.id)}>-</button>
                <span>{i.qty}</span>
                <button className="btn mini" onClick={() => inc(i.id)}>+</button>
              </div>

              <p className="price">${(i.price * i.qty).toFixed(2)}</p>

              <button className="btn mini danger" onClick={() => remove(i.id)}>
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="checkout card">
        <div>
          <p className="muted">Total</p>
          <p className="price big">${total.toFixed(2)}</p>
        </div>

        <div className="checkout-actions">
          <button className="btn ghost" onClick={clear}>Clear Cart</button>
          <button className="btn">Checkout (UI)</button>
        </div>
      </div>
    </div>
  );
}