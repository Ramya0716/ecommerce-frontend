"use client";

import { useCart } from "../context/CartContext";

export default function CartPage() {
  const { cart, removeFromCart, getTotal } = useCart();

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Your Cart</h1>

      {cart.length === 0 ? (
        <div className="p-6 text-center text-gray-500">
      🛒 Your cart is empty
    </div>
      ) : (
        <>
          {cart.map((item: any) => (
            <div
              key={item.id}
              className="flex justify-between border p-3 mb-2 items-center"
            >
              <div>
                <h2 className="font-medium">{item.title}</h2>
                <p>
                  ${item.price} x {item.quantity}
                </p>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-500"
              >
                Remove
              </button>
            </div>
          ))}

          {/* Total */}
          <div className="mt-4 text-lg font-bold">
            Total: ${getTotal().toFixed(2)}
          </div>
        </>
      )}
    </div>

    
  );
}