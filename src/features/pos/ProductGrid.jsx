import React,{useState } from 'react';
import ProductCard from './ProductCard';

const ProductGrid = ({ data,searchText,category,addToCart }) => {
  const filteredProducts = data.filter((p) => {
  const matchesSearch =
    !searchText || p.productName.toLowerCase().includes(searchText.toLowerCase());

  const matchesCategory =
    !category || p.categoryName.toLowerCase() === category.toLowerCase();

  return matchesSearch && matchesCategory;
});

    return (
        <div>
            <div className="row row-cols-1 row-cols-md-3 g-4 product-grid">
                {filteredProducts && filteredProducts.map(p => (
                    <ProductCard key={p.productId} product={p} addToCart={addToCart} />
                ))}

            </div>
        </div>
    );
};

export default ProductGrid;