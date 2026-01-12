
import React from "react";
import { toast } from "react-toastify";
import UserForm from "./UserForm";
import { useUser } from "./hooks/useUser";

const AddUserPage = () => {

       const { addMutation } = useUser();


    return ( 
         <UserForm
            mode="add"
            onSubmit={(data) => {
                addMutation.mutate(data, {
                    onSuccess: () => toast.success("User added successfully!"),
                    onError: () => toast.error("Failed to add User!"),
                });
            }}
        />
     );
}
 
export default AddUserPage;