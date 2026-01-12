// EditProductPage.jsx
import React from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";
import ProductForm from "./ProductForm";
import { useProducts } from "./hooks/useProducts";
import { fetchProductById } from "../../api/productApi"; // API call to get product details

const EditProductPage = () => {
  const { id } = useParams();
  const { updateMutation } = useProducts();

  const { data: selectedProduct, isLoading } = useQuery({
    queryKey: ["product", id],
    queryFn: () => fetchProductById(id),
  });

  if (isLoading) return <p>Loading...</p>;
 
   
  return (
    <ProductForm
      mode="edit"
      initialData={selectedProduct}
      onSubmit={(data) => {
        updateMutation.mutate({ id: selectedProduct.productId,product: data }, {
          onSuccess: () => toast.success("Product updated successfully!"),
          onError: () => toast.error("Failed to update product!"),
        });
      }}
    />
  );
};

export default EditProductPage;
