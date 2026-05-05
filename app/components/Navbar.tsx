"use client";

import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cart } = useCart();

  return (
    <nav className="flex justify-between items-center p-4 border-b">
      <Link href="/" className="font-bold text-lg">
        ShopApp
      </Link>

      <div className="flex gap-4 items-center">
        <Link href="/">Home</Link>

        <Link href="/cart" className="relative">
          Cart 🛒

          {/* Cart Badge */}
          <span className="ml-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
            {cart.length}
          </span>
        </Link>
      </div>
    </nav>
  );
}