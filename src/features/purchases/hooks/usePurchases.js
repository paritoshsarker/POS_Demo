import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  fetchPurchases,
  processPurchaseReturn
} from "../../../api/purchaseApi";

export const usePurchases = () => {
  const queryClient = useQueryClient();

  const { data, isLoading, error } = useQuery({
    queryKey: ['purchases'],   // array form recommended
    queryFn: fetchPurchases,
  });

  const createPurchaseReturnMutation = useMutation({
      mutationFn: processPurchaseReturn, // <-- use "mutationFn" instead of first argument
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['purchases'] });
      },
    });

      return { data, isLoading, error ,createPurchaseReturnMutation};
}