

import React from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify"; 
import { useSupplier } from "./hooks/useSupplier";
import { fetchSuppliersById } from "../../api/supplierApi"; // API call to get product details

import SupplierForm from "./SupplierForm";

const EditSupplierPage = () => {
    const { id } = useParams();
    const { updateMutation } = useSupplier();

    const { data: selectedSupplier, isLoading } = useQuery({
        queryKey: ["suppliers", id],
        queryFn: () => fetchSuppliersById(id),
    });

    if (isLoading) return <p>Loading...</p>;
    return (

        <SupplierForm
            mode="edit"
            initialData={selectedSupplier}
            onSubmit={(data) => {
                updateMutation.mutate({ id: selectedSupplier.supplierId, Supplier: data }, {
                    onSuccess: () => toast.success("Supplier updated successfully!"),
                    onError: () => toast.error("Failed to update Supplier!"),
                });
            }}
        />
    );
}

export default EditSupplierPage;