import React from "react";
import { toast } from "react-toastify";
import CategoryForm from "./CategoryForm";
import { useCategorys } from "./hooks/useCategories";

const AddCategoryPage = () => {
  const { addMutation } = useCategorys();

  return (
    <CategoryForm
      mode="add"
      onSubmit={(data) => {
        addMutation.mutate(data, {
          onSuccess: () => toast.success("Category added successfully!"),
          onError: () => toast.error("Failed to add product!"),
        });
      }}
    />)


}

export default AddCategoryPage;