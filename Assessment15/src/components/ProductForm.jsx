import React, { memo } from "react";
import { useForm } from "react-hook-form";

function ProductForm({ defaultValues, onSubmit, onCancel }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm({
    defaultValues: defaultValues || { name: "", price: "", status: "Active" }
  });

  const submit = async (values) => {
    await onSubmit(values);
    reset({ name: "", price: "", status: "Active" });
  };

  return (
    <div className="rounded-xl2 border border-white/10 bg-gradient-to-b from-white/7 to-white/4 p-4 shadow-soft">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-base font-black">Add / Edit Product</div>
          <div className="text-xs text-sand-200/70">
            React Hook Form + required field validation
          </div>
        </div>

        <div className="flex gap-2">
          {onCancel ? (
            <button
              type="button"
              onClick={onCancel}
              className="rounded-xl2 border border-white/10 bg-white/5 px-3 py-2 text-xs hover:bg-white/10"
            >
              Cancel
            </button>
          ) : null}
        </div>
      </div>

      <form onSubmit={handleSubmit(submit)} className="mt-4 grid grid-cols-1 gap-3">
        {/* Name */}
        <label className="rounded-xl2 border border-white/10 bg-white/5 p-3">
          <div className="text-xs text-sand-200/70">Product Name *</div>
          <input
            className="mt-1 w-full bg-transparent text-sm outline-none placeholder:text-sand-200/40"
            placeholder="Eg: Cocoa Mug"
            {...register("name", { required: "Product name is required" })}
          />
          {errors.name ? (
            <div className="mt-2 text-xs text-brick-500">{errors.name.message}</div>
          ) : null}
        </label>

        {/* Price */}
        <label className="rounded-xl2 border border-white/10 bg-white/5 p-3">
          <div className="text-xs text-sand-200/70">Price (₹) *</div>
          <input
            className="mt-1 w-full bg-transparent text-sm outline-none placeholder:text-sand-200/40"
            placeholder="Eg: 1999"
            inputMode="numeric"
            {...register("price", {
              required: "Price is required",
              validate: (v) => (Number(v) > 0 ? true : "Price must be greater than 0")
            })}
          />
          {errors.price ? (
            <div className="mt-2 text-xs text-brick-500">{errors.price.message}</div>
          ) : null}
        </label>

        {/* Status */}
        <label className="rounded-xl2 border border-white/10 bg-white/5 p-3">
          <div className="text-xs text-sand-200/70">Status</div>
          <select
            className="mt-1 w-full bg-cocoa-950/40 text-sm outline-none rounded-lg border border-white/10 p-2"
            {...register("status")}
          >
            <option value="Active">Active</option>
            <option value="Low Stock">Low Stock</option>
            <option value="Disabled">Disabled</option>
          </select>
        </label>

        <button
          className="mt-1 rounded-xl2 border border-brick-600/35 bg-brick-600/15 px-4 py-3 text-sm font-bold hover:bg-brick-600/20 disabled:opacity-60"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? "Saving..." : "Save Product"}
        </button>
      </form>
    </div>
  );
}

export default memo(ProductForm);