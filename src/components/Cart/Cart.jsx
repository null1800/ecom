// src/components/Cart/Cart.jsx
import React from "react";
import { ShoppingCart } from "lucide-react";

function Cart({ itemCount }) {
  return (
    <div className="relative">
      <ShoppingCart className="w-6 h-6 text-slate-900 cursor-pointer transition-transform duration-300 ease-in-out hover:scale-110" />
      {/* Show cart badge only if there are items */}
      {itemCount > 0 && (
        <div className="absolute top-0 right-0 bg-red-600 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
          {itemCount}
        </div>
      )}
    </div>
  );
}

export default Cart;
