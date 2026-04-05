import React, { useState } from "react";
import ProductCard from "../Product-layout/ProductCard";
import productsData from "../../Data/Products";

const categories = ["All", ...new Set(productsData.map((p) => p.category))];

function SearchBarWithCategory() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts = productsData.filter((product) => {
    const matchesSearch =
      product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <section className="bg-gray-300 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Browse Our Products
        </h2>

        {/* Search Bar */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="🔍 Search products by name or description"
            aria-label="Search products"
            className="bg-white w-full px-5 py-3 text-sm border border-white rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-black transition"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((category, index) => (
            <button
              key={index}
              className={`px-5 py-2 rounded-full text-sm font-medium transition duration-300 border ${
                selectedCategory === category
                  ? "bg-black text-white"
                  : "bg-white text-gray-800 border-gray-300 hover:bg-gray-400"
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 text-sm">
            No products match your search or category.
          </p>
        )}
      </div>
    </section>
  );
}

export default SearchBarWithCategory;
