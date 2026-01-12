
import React from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";
import CategoryForm from "./CategoryForm";
import { useCategorys } from "./hooks/useCategories";
import { fetchCategoryById } from "../../api/categoryApi"; // API call to get product details


const EditCategoryPage = () => {
  const { id } = useParams();
  const { updateMutation } = useCategorys();

  const { data: selectedCategory, isLoading } = useQuery({
    queryKey: ["categories", id],
    queryFn: () => fetchCategoryById(id),
  });

  if (isLoading) return <p>Loading...</p>;


  return (
    <CategoryForm
      mode="edit"
      initialData={selectedCategory}
      onSubmit={(data) => {
        updateMutation.mutate({ id: selectedCategory.categoryId, Category: data }, {
          onSuccess: () => toast.success("Category updated successfully!"),
          onError: () => toast.error("Failed to update Category!"),
        });
      }}
    />
  );
}

export default EditCategoryPage;