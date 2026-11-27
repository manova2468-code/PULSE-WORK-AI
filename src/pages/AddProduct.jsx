
import React, { useState } from "react";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { useOutletContext } from "react-router-dom";

// Zod Validation Schema
const productSchema = z.object({
  name: z.string()
    .trim()
    .min(3, "Product name must contain at least 3 characters"),

  category: z.string()
    .min(1, "Please select a product category"),

  price: z.string()
    .min(1, "Price is required")
    .refine(
      (value) => /^\d+$/.test(value) && Number(value) > 0,
      "Enter a valid price greater than zero"
    ),

  condition: z.string()
    .min(1, "Please select product condition"),

  description: z.string()
    .trim()
    .min(10, "Description must contain at least 10 characters"),

  image: z.string()
    .trim()
    .url("Enter a valid image URL")
});

function AddProduct() {

  const { addProduct } = useOutletContext();

  const [success, setSuccess] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: "",
      category: "",
      price: "",
      condition: "",
      description: "",
      image: ""
    }
  });

  // Submit valid product
  const onSubmit = (data) => {

    addProduct({
      ...data,
      id: Date.now(),
      price: Number(data.price),
      isMine: true
    });

    setSuccess("Product added successfully to ReUseHub!");

    reset();
  };

  const inputStyle =
    "w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-500";

  const errorStyle = "text-red-500 text-sm mt-1";

  return (
    <div className="max-w-3xl mx-auto">

      <h1 className="text-3xl font-bold text-gray-800">
        Add New Product ➕
      </h1>

      <p className="text-gray-500 mt-2 mb-6">
        List your unused products and give them a second life.
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="bg-white p-6 md:p-8 rounded-xl shadow-sm space-y-5"
      >

        {/* Product Name */}
        <div>
          <label className="block font-semibold mb-2">
            Product Name *
          </label>

          <input
            {...register("name")}
            placeholder="Enter product name"
            className={inputStyle}
          />

          {errors.name && (
            <p className={errorStyle}>{errors.name.message}</p>
          )}
        </div>

        {/* Category */}
        <div>
          <label className="block font-semibold mb-2">
            Product Category *
          </label>

          <select {...register("category")} className={inputStyle}>
            <option value="">Select category</option>
            <option value="Furniture">Furniture</option>
            <option value="Electronics">Electronics</option>
            <option value="Sports">Sports</option>
            <option value="Eco Products">Eco Products</option>
            <option value="Clothing">Clothing</option>
            <option value="Books">Books</option>
          </select>

          {errors.category && (
            <p className={errorStyle}>{errors.category.message}</p>
          )}
        </div>

        {/* Price */}
        <div>
          <label className="block font-semibold mb-2">
            Product Price (₹) *
          </label>

          <input
            type="number"
            {...register("price")}
            placeholder="Enter price"
            className={inputStyle}
          />

          {errors.price && (
            <p className={errorStyle}>{errors.price.message}</p>
          )}
        </div>

        {/* Condition */}
        <div>
          <label className="block font-semibold mb-2">
            Product Condition *
          </label>

          <select {...register("condition")} className={inputStyle}>
            <option value="">Select condition</option>
            <option value="New">New</option>
            <option value="Used - Excellent">Used - Excellent</option>
            <option value="Used - Good">Used - Good</option>
            <option value="Used - Fair">Used - Fair</option>
          </select>

          {errors.condition && (
            <p className={errorStyle}>{errors.condition.message}</p>
          )}
        </div>

        {/* Description */}
        <div>
          <label className="block font-semibold mb-2">
            Product Description *
          </label>

          <textarea
            {...register("description")}
            rows="4"
            placeholder="Describe your product..."
            className={inputStyle}
          />

          {errors.description && (
            <p className={errorStyle}>
              {errors.description.message}
            </p>
          )}
        </div>

        {/* Image URL */}
        <div>
          <label className="block font-semibold mb-2">
            Product Image URL *
          </label>

          <input
            {...register("image")}
            placeholder="https://example.com/image.jpg"
            className={inputStyle}
          />

          {errors.image && (
            <p className={errorStyle}>{errors.image.message}</p>
          )}
        </div>

        {/* Success Message */}
        {success && (
          <div className="bg-green-100 text-green-800 p-4 rounded-lg">
            ✅ {success}
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg disabled:opacity-50"
        >
          {isSubmitting ? "Adding Product..." : "Add Product"}
        </button>

      </form>
    </div>
  );
}

export default AddProduct;
