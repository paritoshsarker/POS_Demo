import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  fetchSales,
  processSaleReturn
} from "../../../api/salesApi";

export const useSales = () => {
  const queryClient = useQueryClient();

  const { data, isLoading, error } = useQuery({
    queryKey: ['sales'],   // array form recommended
    queryFn: fetchSales,
  });

  const createSaleReturnMutation = useMutation({
    mutationFn: processSaleReturn, // <-- use "mutationFn" instead of first argument
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sales'] });
    },
  });

  /*  
  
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
    }); */

  return { data, isLoading, error ,createSaleReturnMutation};
};

