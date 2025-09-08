import ProductCard from './ProductCard';
import React, { useState, useEffect } from 'react';

const ProductGrid = () => {
  const [products, setProductItems] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/products/") 
      .then(res => res.json())
      .then(data => setProductItems(data));
  }, []);

  return (
    <div className="flex flex-wrap mx-16 justify-center my-24 gap-16">
      {products.length > 0 ? (
        products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))
      ) : (
        <p className="text-gray-500">No products available.</p>
      )}
    </div>
  );
};

export default ProductGrid;
