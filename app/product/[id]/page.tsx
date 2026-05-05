"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useCart } from "@/app/context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<any>(null);

  useEffect(() => {
    const fetchProduct = async () => {
      const res = await fetch(
        `https://fakestoreapi.com/products/${id}`
      );
      const data = await res.json();
      setProduct(data);
    };

    fetchProduct();
  }, [id]);

  if (!product) return <p className="p-4">Loading...</p>;

  return (
    <div className="p-6 flex gap-6">
      <img src={product.image} className="h-60 object-contain" />

      <div>
        <h1 className="text-xl font-bold">{product.title}</h1>
        <p className="mt-2">${product.price}</p>
        <p className="mt-2 text-gray-600">{product.description}</p>

        <button
          onClick={() => addToCart(product)}
          className="mt-4 bg-blue-500 text-white px-4 py-2"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}