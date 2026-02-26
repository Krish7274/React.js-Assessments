import React, { useState } from "react";

export default function AdminProducts() {
  const [products] = useState([
    { id: "P-101", name: "Blue Hoodie", stock: 23 },
    { id: "P-102", name: "Red Sneakers", stock: 8 },
    { id: "P-103", name: "Desk Lamp", stock: 0 },
  ]);

  return (
    <div>
      <h2>Products</h2>
      {products.map((p) => (
        <div key={p.id}>
          {p.name} - {p.stock}
        </div>
      ))}
    </div>
  );
}