import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  fetchAccounts,
  createAccount,
  updateAccount,
  deleteAccount,
} from "../../../api/accountApi";

export const useAccounts = () => {
  const queryClient = useQueryClient();

  const { data, isLoading, error } = useQuery({
    queryKey: ['accounts'],   // array form recommended
    queryFn: fetchAccounts,
  });

  const addMutation = useMutation({
  mutationFn: createAccount, // <-- use "mutationFn" instead of first argument
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['accounts'] });
  },
});

  const updateMutation = useMutation({
  mutationFn: ({ id, account }) => updateAccount(id, account),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['accounts'] });
  },
});

  const deleteMutation = useMutation({
    mutationFn:({id})=>deleteAccount(id),
    onSuccess:()=>{
      queryClient.invalidateQueries({queryKey:['accounts']})
    }
  });

  return { data, isLoading, error, addMutation, updateMutation, deleteMutation };
};

