import React from 'react';

const ProductCard = ({ product, addToCart }) => {
    return (
        <>
            <div className="col">
                <div className="card h-100 product-card">
                    <div className="card-body">
                        {product.unitsInStock === 0 ? (
                            <span className="badge bg-danger mb-2">Out of Stock</span>
                        ) : product.unitsInStock <= product.reorderLevel ? (
                            <span className="badge bg-warning mb-2">Low Stock</span>
                        ) : (
                            <span className="badge bg-success mb-2">In Stock</span>
                        )}
                        <h5 className="card-title">{product.productName}</h5>
                        <p className="card-text">{product.categoryName}</p>
                        <p>Stock: {product.unitsInStock}</p>
                        <div className="d-flex justify-content-between align-items-center">
                            <h6 className="mb-0 text-primary">${product.unitPrice}</h6>
                            <button disabled={product.unitsInStock < 1} onClick={() => addToCart(product)} className="btn btn-sm btn-primary  text-nowrap">Add to Cart</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ProductCard;