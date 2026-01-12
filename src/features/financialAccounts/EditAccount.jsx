import React from 'react';
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useAccounts } from "./hooks/useAccounts";
import { fetchAccountById } from '../../api/accountApi'; 
import AccountForm from './AccountForm';

function EditAccountPage(props) {
  const { id } = useParams();
  const { updateMutation } = useAccounts();

  const { data: selectedAccount, isLoading } = useQuery({
    queryKey: ["account", id],
    queryFn: () => fetchAccountById(id),
  });

  if (isLoading) return <p>Loading...</p>;
 
   
  return (
    <AccountForm
      mode="edit"
      initialData={selectedAccount}
      onSubmit={(data) => {
        updateMutation.mutate({ id: selectedAccount.accountId,account: data }, {
          onSuccess: () => toast.success("Product updated successfully!"),
          onError: () => toast.error("Failed to update product!"),
        });
      }}
    />
  );
}

export default EditAccountPage;