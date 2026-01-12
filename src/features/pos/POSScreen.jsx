// src/features/pos/POSScreen.jsx
import React, { useState, useContext } from "react";
import {
  Paper,
  Autocomplete,
  TextField
} from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { fetchCategories } from "../../api/categoryApi";
import { fetchCustomers } from "../../api/customerApi";
import { AuthContext } from "../../context/AuthContext";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

import { useProducts } from "../products/hooks/useProducts";
import ProductGrid from "./ProductGrid";
import BarcodeScanner from "../../component/BarcodeScanner";

import "./pos.css";

export default function POSScreen() {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  // Queries
  const { data: products, isLoading, error } = useProducts();
  const { data: categories } = useQuery({ queryKey: ["categories"], queryFn: fetchCategories });
  const { data: customers } = useQuery({ queryKey: ["customers"], queryFn: fetchCustomers });

  // State
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [cart, setCart] = useState([]);

  /** -------------------------------
   *  CART OPERATIONS
   *  ------------------------------- */
  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === product.productId);
      if (existing) {
        if (existing.qty + 1 > product.unitsInStock) {
          toast.error("Cannot add more than available stock!");
          return prev;
        }
        return prev.map((item) =>
          item.productId === product.productId ? { ...item, qty: item.qty + 1 } : item
        );
      }
      if (product.unitsInStock < 1) {
        toast.error("Product is out of stock!");
        return prev;
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (productId, qty) => {
    if (qty < 1) return;
    setCart((prev) =>
      prev.map((item) => (item.productId === productId ? { ...item, qty } : item))
    );
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  };

  const clearCart = () => setCart([]);

  const handleProductFound = (product) => addToCart(product);

  /** -------------------------------
   *  CALCULATIONS
   *  ------------------------------- */
  const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);

  // Product-wise VAT (Bangladesh standard: taxRate stored per product, e.g., 0.15 for 15%)
  const tax = cart.reduce(
    (sum, item) => sum + item.unitPrice * item.qty * (item.taxRate/100 || 0),
    0
  );

  const discount = subtotal * 0.05; // Example: 5% flat discount
  const total = Number((subtotal + tax - discount).toFixed(2));

  /** -------------------------------
   *  SUBMIT HANDLER
   *  ------------------------------- */
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedCustomer) {
      toast.error("Please select a customer.");
      return;
    }

    const paymentData = {
      balanceDue: selectedCustomer.balanceDue,
      amount: total,
      transactionType: "Sale",
    };

    const saleData = {
      saleId: 0,
      customerId: selectedCustomer?.customerID,
      userId: user.id,
      totalAmount: total,
      discount,
      tax,
      status: "Completed",
    };

    const saleDetailsData = cart.map((item) => ({
      productId: item.productId,
      quantity: item.qty,
      unitPrice: item.unitPrice,
      discount: discount,
      totalPrice: item.unitPrice * item.qty,
      taxRate: item.taxRate || 0,
      taxAmount: item.unitPrice * item.qty * (item.taxRate || 0),
    }));

    const payload = { sale: saleData, saleDetails: saleDetailsData, payment: paymentData };

    navigate("/payment", { state: payload });
  };

  /** -------------------------------
   *  UI
   *  ------------------------------- */
  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading products</p>;

  return (
    <Paper>
      <div className="container main-container">
        <div className="row g-4">
          {/* LEFT SIDE: Products */}
          <div className="col-lg-8">
            <div className="row mb-4">
              <div className="col-md-6">
                <div className="input-group">
                  <span className="input-group-text bg-white">
                    <i className="bi bi-search"></i>
                  </span>
                  <input
                    className="form-control"
                    placeholder="Search product (By Name)…"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
              </div>
              <div className="col-md-6">
                <BarcodeScanner onProductFound={handleProductFound} />
              </div>
            </div>

            <div className="row mb-4">
              <div className="col-md-8">
                <div className="input-group">
                  <span className="input-group-text bg-white">
                    <i className="bi bi-person"></i>
                  </span>
                  <Autocomplete
                    options={customers || []}
                    getOptionLabel={(option) => option.name}
                    value={selectedCustomer}
                    onChange={(event, newValue) => setSelectedCustomer(newValue)}
                    renderInput={(params) => (
                      <TextField className="form-control" {...params} placeholder="Select Customer" />
                    )}
                    sx={{ width: 300 }}
                  />
                </div>
              </div>
              <div className="col-md-4">
                <select
                  className="form-select"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="">Select Category</option>
                  {categories &&
                    categories.map((c) => (
                      <option key={c.categoryId} value={c.categoryId}>
                        {c.name}
                      </option>
                    ))}
                </select>
              </div>
            </div>
            <hr className="mb-4" />
            <ProductGrid
              data={products}
              searchText={search}
              category={category}
              addToCart={addToCart}
            />
          </div>

          {/* RIGHT SIDE: Cart */}
          <div className="col-lg-4">
            <div className="card h-100">
              <div className="card-header bg-light">
                <h5 className="card-title mb-0">
                  <i className="bi bi-cart3"></i> Shopping Cart
                </h5>
              </div>
              <div className="card-body d-flex flex-column p-0">
                {/* Cart Items */}
                <div className="cart-items flex-grow-1 overflow-auto">
                  {cart.map((item, i) => (
                    <div
                      key={item.productId}
                      className="d-flex justify-content-between align-items-center mb-1 p-1 rounded cart-item small"
                    >
                      <div style={{ flex: 2 }}>
                        {i + 1}. {item.productName}
                      </div>
                      <div style={{ flex: 1 }} className="me-1">
                        <input
                          type="number"
                          className="form-control form-control-sm"
                          value={item.qty}
                          min="1"
                          onChange={(e) =>
                            updateQty(item.productId, parseInt(e.target.value))
                          }
                        />
                      </div>
                      <div style={{ flex: 1, textAlign: "right" }}>
                        ${(item.unitPrice * item.qty).toFixed(2)}
                      </div>
                      <div style={{ flex: 0 }} className="ms-1">
                        <button
                          onClick={() => removeFromCart(item.productId)}
                          className="btn btn-sm btn-outline-danger p-0 px-1"
                        >
                          <i className="bi bi-trash"></i>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Cart Summary */}
                <div className="cart-summary border-top bg-light p-2 small">
                  <div className="d-flex justify-content-between">
                    <span>Subtotal:</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span>VAT (per product):</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span>Discount (5%):</span>
                    <span className="text-success">-${discount.toFixed(2)}</span>
                  </div>
                  <hr className="my-1" />
                  <div className="d-flex justify-content-between">
                    <strong>Total:</strong>
                    <strong>${total.toFixed(2)}</strong>
                  </div>
                  <div className="d-grid gap-1 mt-1">
                    <button
                      onClick={handleSubmit}
                      className="btn btn-primary btn-sm"
                    >
                      Complete Sale
                    </button>
                    <button
                      onClick={clearCart}
                      className="btn btn-outline-secondary btn-sm"
                    >
                      Clear Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Paper>
  );
}
