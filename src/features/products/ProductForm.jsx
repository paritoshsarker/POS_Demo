import React, { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useProducts } from "./hooks/useProducts";
import { fetchSuppliers } from "../../api/supplierApi";
import { fetchCategories } from "../../api/categoryApi";
import { toast } from 'react-toastify';
import {
  Box,
  Button,
  TextField,
  Grid,
  Typography,
  Paper,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  FormControlLabel,
  Checkbox,
  CircularProgress,
} from "@mui/material";
import axiosInstance from "../../api/axiosInstance";

const ProductForm = ({ initialData, mode = "add", onSubmit }) => {
  const [formData, setFormData] = useState(initialData || {
    productId: 0,
    productName: "",
    supplierId: "",
    categoryId: "",
    barcode: "",
    quantityPerUnit: "",
    unitPrice: "",
    unitsInStock: 0,
    unitsOnOrder: 0,
    reorderLevel: "",
    discontinued: false,
  });


  const [loading, setLoading] = useState(false);
  // Load suppliers & categories on mount
  const { data: suppliers, isLoading: suppliersLoading } = useQuery({
    queryKey: ["suppliers"],
    queryFn: fetchSuppliers,
  });

  const { data: categories, isLoading: categoriesLoading } = useQuery({
    queryKey: ["categories"],
    queryFn: fetchCategories,
  });

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === "number" ? Number(value) : value,
    });
  };

  const handleCheckboxChange = (e) => {
    setFormData({
      ...formData,
      discontinued: e.target.checked,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    onSubmit(formData);
    if (mode == 'add') {
      setFormData({
        productId: 0,
        productName: "",
        supplierId: "",
        categoryId: "",
        quantityPerUnit: "",
        unitPrice: "",
        barcode: "",
        unitsInStock: "",
        unitsOnOrder: "",
        reorderLevel: "",
        discontinued: false,
      });
    }


    /*     addMutation.mutate(formData, {
          onSuccess: () => {
            toast.success("Product added successfully!");
            setFormData({
              productName: "",
              supplierId: "",
              categoryId: "",
              quantityPerUnit: "",
              unitPrice: "",
              unitsInStock: "",
              unitsOnOrder: "",
              reorderLevel: "",
              discontinued: false,
            });
          },
          onError: () => {
            toast.error("Failed to add product!");
          },
        }); */
  };

  if (suppliersLoading || categoriesLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight={200}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <div className="card p-3">
      <form onSubmit={handleSubmit}>
        <div className="row g-3">
          {/* Product Name */}
          <div className="col-12 col-sm-6">
            <label className="form-label">Product Name</label>
            <input
              type="text"
              className="form-control"
              name="productName"
              value={formData.productName}
              onChange={handleChange}
              required
            />
          </div>

          {/* Supplier */}
          <div className="col-12 col-sm-6">
            <label className="form-label">Supplier</label>
            <select
              className="form-select"
              name="supplierId"
              value={formData.supplierId}
              onChange={handleChange}
            >
              <option value="">Select Supplier</option>
              {suppliers.map((s) => (
                <option key={s.supplierId} value={s.supplierId}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          {/* Category */}
          <div className="col-12 col-sm-6">
            <label className="form-label">Category</label>
            <select
              className="form-select"
              name="categoryId"
              value={formData.categoryId}
              onChange={handleChange}
            >
              <option value="">Select Category</option>
              {categories.map((c) => (
                <option key={c.categoryId} value={c.categoryId}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Quantity Per Unit */}
          <div className="col-12 col-sm-6">
            <label className="form-label">Quantity Per Unit</label>
            <input
              type="text"
              className="form-control"
              name="quantityPerUnit"
              value={formData.quantityPerUnit}
              onChange={handleChange}
            />
          </div>

          {/* Unit Price */}
          <div className="col-12 col-sm-6">
            <label className="form-label">Unit Price</label>
            <input
              type="number"
              className="form-control"
              name="unitPrice"
              value={formData.unitPrice}
              onChange={handleChange}
            />
          </div>

          {/* Units On Order */}
          <div className="col-12 col-sm-6">
            <label className="form-label">Barcode</label>
            <input
              type="text"
              className="form-control"
              name="barcode"
              value={formData.barcode}
              onChange={handleChange}
            />
          </div>
          <div className="col-12 col-sm-6">
            <label className="form-label">TaxRate</label>
            <input
              type="text"
              className="form-control"
              name="taxRate"
              value={formData.taxRate}
              onChange={handleChange}
            />
          </div>
          {/* Reorder Level */}
          <div className="col-12 col-sm-6">
            <label className="form-label">Reorder Level</label>
            <input
              type="number"
              className="form-control"
              name="reorderLevel"
              value={formData.reorderLevel}
              onChange={handleChange}
            />
          </div>

          {/* Discontinued Checkbox */}
          <div className="col-12 col-sm-6 d-flex align-items-center">
            <div className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                name="discontinued"
                checked={formData.discontinued}
                onChange={handleCheckboxChange}
                id="discontinuedCheckbox"
              />
              <label className="form-check-label" htmlFor="discontinuedCheckbox">
                Discontinued
              </label>
            </div>
          </div>

          {/* Submit Button */}
          <div className="col-12 col-sm-6">
            <button type="submit" className="btn btn-primary w-100" disabled={loading}>
              {loading ? 'Saving...' : mode === "edit" ? "Update Product" : "Add Product"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default ProductForm;
