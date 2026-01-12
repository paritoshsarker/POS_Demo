
import React from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useUser } from "./hooks/useUser";
import { fetchUsersById } from "../../api/userApi"; // API call to get product details

import UserForm from "./UserForm";

const EditUserPage = () => {


    const { id } = useParams();
    const { updateMutation } = useUser();

    const { data: selectedusers, isLoading } = useQuery({
        queryKey: ["users", id],
        queryFn: () => fetchUsersById(id),
    });

    if (isLoading) return <p>Loading...</p>;


    return (

        <UserForm
            mode="edit"
            initialData={selectedusers}
            onSubmit={(data) => {
                updateMutation.mutate({ id: selectedusers.id, User: data }, {
                    onSuccess: () => toast.success("User updated successfully!"),
                    onError: () => toast.error("Failed to update User!"),
                });
            }}
        />
    );
}

export default EditUserPage;