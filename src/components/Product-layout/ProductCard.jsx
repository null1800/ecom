// src/components/Product-layout/ProductCard.jsx
import React, { useState } from "react";
import { FaHeart, FaShoppingCart } from "react-icons/fa";

function ProductCard({ product }) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">
      <div className="relative">
        <img
          src={product.img}
          alt={product.title}
          className="w-full h-48 object-cover"
        />
        <button
          onClick={() => setLiked(!liked)}
          className="absolute top-2 right-2 text-yellow-500 bg-white p-2 rounded-full shadow-md"
        >
          <FaHeart className={liked ? "fill-yellow-500" : "fill-none"} />
        </button>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold">{product.title}</h3>
        <p className="text-sm text-gray-500">{product.category}</p>
        <p className="text-gray-800 font-semibold my-2">K{product.price}</p>
        <p className="text-sm text-gray-600">{product.description}</p>
        <button className="mt-4 w-full bg-black text-white py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-800 transition">
          <FaShoppingCart /> Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
