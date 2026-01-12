
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  fetchSuppliers,
  fetchSuppliersById,
  createSuppliers,
  updateSuppliers,
  deleteSuppliers
}
  from '../../../api/supplierApi'


export const useSupplier = () => {
  const queryClient = useQueryClient();

  const { data, isLoading, error } = useQuery({
    queryKey: ['suppliers'],
    queryFn: fetchSuppliers
  });

  const addMutation = useMutation({
    mutationFn: createSuppliers, // <-- use "mutationFn" instead of first argument
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['suppliers'] });
    },
  });


  const updateMutation = useMutation({
    mutationFn: ({ id, Supplier }) => updateSuppliers(id, Supplier),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['suppliers'] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: ({ id }) => deleteSuppliers(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['suppliers'] })
    }
  });
  return { data, isLoading, error, addMutation, updateMutation, deleteMutation };
};

