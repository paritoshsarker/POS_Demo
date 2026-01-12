import React from 'react';
import AccountForm from './AccountForm';
import { toast } from "react-toastify";
import { useAccounts } from "./hooks/useAccounts";

function AddAccountPage(props) {
  const { addMutation } = useAccounts();
  
    return (
  <AccountForm
    mode="add"
    onSubmit={(data) => {
      addMutation.mutate(data, {
        onSuccess: () => toast.success("Account added successfully!"),
        onError: () => toast.error("Failed to add account!"),
      });
    }}
  />)
}

export default AddAccountPage;