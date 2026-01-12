import React, { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useSupplier } from "./hooks/useSupplier";
import { fetchSuppliers } from "../../api/supplierApi";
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
const SupplierForm = ({ initialData, mode = "add", onSubmit }) => {

  const [formData, setFormData] = useState(initialData || {
    supplierId: 0,
    name: "",
    contactName: '',
    address: "",
    email: "",
    phone: "",
/*     createdAt: '',
    updatedAt: '' */
  });



  const [loading, setLoading] = useState(false);
  // Load suppliers & categories on mount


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
        supplierId: 0,
        name: "",
        contactName: '',
        address: "",
        email: "",
        phone: "",
        createdAt: '',
        updatedAt: ''
      });
    }
  };


  return (
    <div className="container py-4">
      <div className="card p-3">
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            {/* Product Name */}
            <div className="col-12 col-sm-6">
              <label className="form-label">Supplier Name</label>
              <input
                type="text"
                className="form-control"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>


            <div className="col-12 col-sm-6">
              <label className="form-label">Contact Name</label>
              <input
                type="text"
                className="form-control"
                name="contactName"
                value={formData.contactName}
                onChange={handleChange}
              />
            </div>


            <div className="col-12 col-sm-6">
              <label className="form-label">Email</label>
              <input
                type="text"
                className="form-control"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>


            <div className="col-12 col-sm-6">
              <label className="form-label">Phone</label>
              <input
                type="text"
                className="form-control"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div className="col-12 col-sm-6">
              <label className="form-label">Address</label>
              <textarea
                type="text"
                className="form-control"
                name="address"
                value={formData.address}
                onChange={handleChange}
              />
            </div>







            {/* Submit Button */}
            <div className="col-12 col-sm-6">
              <button type="submit" className="btn btn-primary w-100" disabled={loading}>
                {loading ? 'Saving...' : mode === "edit" ? "Update Supplier" : "Add Supplier"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default SupplierForm;