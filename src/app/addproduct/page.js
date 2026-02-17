"use client";

export const dynamic = "force-dynamic";

import React, { useEffect, useState } from "react";
import styles from "./page.module.css";
import { useRouter, useSearchParams } from "next/navigation";

function AddProduct() {
  const [formData, setFormData] =
    useState <
    FormData >
    {
      name: "",
      price: "",
      color: "",
      company: "",
    };

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const searchParams = useSearchParams();
  const id = searchParams.get("_id");
  const router = useRouter();

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.price ||
      !formData.color ||
      !formData.company
    ) {
      setMessage("Please fill all fields");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const apiUrl = !id
        ? `${baseUrl}/api/products`
        : `${baseUrl}/api/products/${id}`;

      const res = await fetch(apiUrl, {
        method: id ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage(
          id ? "Product updated successfully!" : "Product added successfully!",
        );

        setFormData({
          name: "",
          price: "",
          color: "",
          company: "",
        });

        router.push("/product");
      } else {
        setMessage(id ? "Failed to update product" : "Failed to add product");
      }
    } catch (error) {
      setMessage("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // Fetch product for edit mode
  const getProduct = async (productId) => {
    try {
      const res = await fetch(`${baseUrl}/api/products/${productId}`);

      if (!res.ok) {
        throw new Error("Failed to fetch product");
      }

      const data = await res.json();
      const product = data.result;

      setFormData({
        name: product?.name || "",
        price: product?.price || "",
        color: product?.color || "",
        company: product?.company || "",
      });
    } catch (error) {
      console.error("Error fetching product:", error);
      setMessage("Failed to load product");
    }
  };

  useEffect(() => {
    if (id) {
      getProduct(id);
    }
  }, [id]);

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>
        {id ? "Update Product" : "Add Product"}
      </h2>

      <form onSubmit={handleSubmit} className={styles.form}>
        <input
          type="text"
          name="name"
          placeholder="Product Name"
          value={formData.name}
          onChange={handleChange}
          className={styles.input}
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          className={styles.input}
        />

        <input
          type="text"
          name="color"
          placeholder="Color"
          value={formData.color}
          onChange={handleChange}
          className={styles.input}
        />

        <input
          type="text"
          name="company"
          placeholder="Company"
          value={formData.company}
          onChange={handleChange}
          className={styles.input}
        />

        <button type="submit" className={styles.button} disabled={loading}>
          {loading
            ? id
              ? "Updating..."
              : "Adding..."
            : id
              ? "Update Product"
              : "Add Product"}
        </button>

        {message && <p className={styles.message}>{message}</p>}
      </form>
    </div>
  );
}

export default AddProduct;
