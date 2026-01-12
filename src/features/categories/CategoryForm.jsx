import React, { useState } from 'react';
import { useQuery } from "@tanstack/react-query";
import { toast } from 'react-toastify';


import { useCategorys } from '../categories/hooks/useCategories';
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

const CategoryForm = ({ initialData, mode = 'add', onSubmit }) => {


  const [formData, setFormData] = useState(initialData || {
    categoryId: 0,
    name: '',
    description: '',
  });

  //const { addMutation } = useCategorys();
  const [loading, setLoading] = useState(false);


  const handleSubmit = async (e) => {
    e.preventDefault();
    onSubmit(formData);
    if (mode == 'add') {
      setFormData({
        categoryId: 0,
        name: '',
        description: ''
      });
    }

  }


  // const handleSubmit = async (e) => {
  //     e.preventDefault();
  //     addMutation.mutate(formData, {
  //       onSuccess: () => {
  //         alert("Category added successfully!");
  //         setFormData({
  //            Name: '',
  //          Description: ''
  //         });
  //       },
  //       onError: () => {
  //         alert("Failed to add Category!");
  //       },
  //     });
  //   };

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === "number" ? Number(value) : value,
    });
  };





  return (
    <div className='container-fluid py-4'>
      <div className="card p-3">
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            {/* Product Name */}
            <div className="col-12 col-sm-6">
              <label className="form-label">Category Name</label>
              <input
                type="text"
                className="form-control"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="row g-3">
            <div className="col-12 col-sm-6">
              <label className="form-label">Description</label>
              <textarea
                className="form-control"
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
              />
            </div>
          </div>
     
            <div className="col-12 col-sm-6  mt-3">
              <button type="submit" className="btn btn-primary w-100" disabled={loading}>
                {loading ? 'Saving...' : mode === "edit" ? "Update Category" : "Add Category"}
              </button>
            </div>

        </form>

      </div>

    </div>
  );
}

export default CategoryForm;
