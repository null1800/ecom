import React from 'react';
import ProductCard from './ProductCard';

function ProductGrid({ products }) {
  if (!Array.isArray(products)) {
    console.error('Expected products to be an array');
    return <div></div>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-10">
      {products.length === 0 ? (
        <p className="text-center col-span-full"></p>
      ) : (
        products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))
      )}
    </div>
  );
}

export default ProductGrid;
