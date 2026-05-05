"use client";

import { useCart } from "../context/CartContext";

export default function Toast() {
  const { toast } = useCart();

  if (!toast) return null;

  return (
    <div className="fixed bottom-5 right-5 bg-black text-white px-4 py-2 rounded">
      {toast}
    </div>
  );
}