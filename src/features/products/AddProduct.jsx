import React from "react";
import { toast } from "react-toastify";
import ProductForm from "./ProductForm";
import { useProducts } from "./hooks/useProducts";

const AddProductPage = () => {
  const { addMutation } = useProducts();

  return (
<ProductForm
  mode="add"
  onSubmit={(data) => {
    addMutation.mutate(data, {
      onSuccess: () => toast.success("Product added successfully!"),
      onError: () => toast.error("Failed to add product!"),
    });
  }}
/>)

};

export default AddProductPage;