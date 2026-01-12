
import React from "react";
import { toast } from "react-toastify";
import SupplierForm from "./SupplierForm";
import { useSupplier } from "./hooks/useSupplier";

const AddSupplierPage = () => {
    const { addMutation } = useSupplier();

    return (
        <SupplierForm
            mode="add"
            onSubmit={(data) => {
                addMutation.mutate(data, {
                    onSuccess: () => toast.success("Supplier added successfully!"),
                    onError: () => toast.error("Failed to add Supplier!"),
                });
            }}
        />)
}

export default AddSupplierPage;