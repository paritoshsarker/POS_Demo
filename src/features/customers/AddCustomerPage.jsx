import React from "react";
import { toast } from "react-toastify";
import CustomerForm from "./CustomerForm";
import { useCustomers } from "./hooks/useCustomers";

const AddCustomer = () => {
  const { addMutation } = useCustomers();

  return (
    <CustomerForm
      mode="add"
      onSubmit={(data) => {
        addMutation.mutate(data, {
          onSuccess: () => toast.success("Customer added successfully!"),
          onError: () => toast.error("Failed to add Customer!"),
        });
      }}
    />)
}

export default AddCustomer;