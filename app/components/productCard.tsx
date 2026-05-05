"use client";

import { useCart } from "../context/CartContext";
import Link from "next/link";

export default function ProductCard({ product }: any) {
  const { addToCart } = useCart();

  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-lg transition bg-white flex flex-col">
      <Link href={`/product/${product.id}`}>
        <img
          src={product.image}
          className="h-40 mx-auto object-contain"
        />
      </Link>

      <h2 className="text-sm mt-2 line-clamp-2">{product.title}</h2>

      <p className="font-bold mt-1">${product.price}</p>

      <button
        onClick={() => addToCart(product)}
        className="mt-auto bg-blue-600 hover:bg-blue-700 text-white py-2 rounded"
      >
        Add to Cart
      </button>
    </div>
  );
}