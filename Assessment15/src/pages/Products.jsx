import React, { useCallback, useMemo, useState } from "react";
import ProductForm from "../components/ProductForm.jsx";
import DataTable from "../components/DataTable.jsx";

export default function Products() {
  const [products, setProducts] = useState([
    { id: "P-1001", name: "Cocoa Mug", price: "₹499", status: "Active" },
    { id: "P-1002", name: "Brick Hoodie", price: "₹1299", status: "Low Stock" }
  ]);

  const columns = useMemo(
    () => [
      { key: "id", label: "ID", className: "col-span-3 font-mono text-sand-200/80" },
      { key: "name", label: "Name", className: "col-span-5" },
      { key: "price", label: "Price", className: "col-span-2" },
      { key: "status", label: "Status", className: "col-span-2" }
    ],
    []
  );

  // ✅ useCallback handler
  const handleAdd = useCallback(async (values) => {
    const id = `P-${Math.floor(1000 + Math.random() * 9000)}`;
    const newItem = {
      id,
      name: values.name.trim(),
      price: `₹${Number(values.price).toLocaleString("en-IN")}`,
      status: values.status
    };

    setProducts((prev) => [newItem, ...prev]);
  }, []);

  const tableRows = useMemo(() => products, [products]);

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_380px]">
      <div className="space-y-3">
        <div className="rounded-xl2 border border-white/10 bg-white/5 p-4 shadow-soft">
          <div className="text-base font-black">Products Table</div>
          <div className="text-xs text-sand-200/70">Optimized via React.memo</div>
          <div className="mt-3">
            <DataTable columns={columns} rows={tableRows} />
          </div>
        </div>
      </div>

      <div>
        <ProductForm onSubmit={handleAdd} />
      </div>
    </div>
  );
}