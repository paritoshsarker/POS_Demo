import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  fetchCustomers,
  createCustomer,
  updateCustomer,
  deleteCustomer,
} from "../../../api/customerApi";

export const useCustomers = () => {
  const queryClient = useQueryClient();

  const { data, isLoading, error } = useQuery({
    queryKey: ['customers'],   // array form recommended
    queryFn: fetchCustomers,
  });

  const addMutation = useMutation({
  mutationFn: createCustomer, // <-- use "mutationFn" instead of first argument
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['Customers'] });
  },
});

  const updateMutation = useMutation({
  mutationFn: ({ id, Customer }) => updateCustomer(id, Customer),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['Customers'] });
  },
});

  const deleteMutation = useMutation({
    mutationFn:({id})=>deleteCustomer(id),
    onSuccess:()=>{
      queryClient.invalidateQueries({queryKey:['Customers']})
    }
  });

  return { data, isLoading, error, addMutation, updateMutation, deleteMutation };
};

