

// EditProductPage.jsx
import React from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";
import CustomerForm from "./CustomerForm";
import { useCustomers } from "./hooks/useCustomers";
import { fetchCustomerById } from "../../api/customerApi"; // API call to get product details


const EditCustomerPage = () => {
  const { id } = useParams();
  const { updateMutation } = useCustomers();

  const { data: selectedCustomer, isLoading } = useQuery({
    queryKey: ["customers", id],
    queryFn: () => fetchCustomerById(id),
  });

  if (isLoading) return <p>Loading...</p>;


  console.log(selectedCustomer);

  return (
    <CustomerForm
      mode="edit"
      initialData={selectedCustomer}
      onSubmit={(data) => {
        updateMutation.mutate({ id: selectedCustomer.customerID, Customer: data }, {
          onSuccess: () => toast.success("Customer updated successfully!"),
          onError: () => toast.error("Failed to update Customer!"),
        });
      }}
    />
  );
}

export default EditCustomerPage;