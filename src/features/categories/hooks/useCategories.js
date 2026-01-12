import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  fetchCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../../../api/categoryApi";

export const useCategorys = () => {
  const queryClient = useQueryClient();

  const { data, isLoading, error } = useQuery({
    queryKey: ['categories'],   // array form recommended
    queryFn: fetchCategories,
  });

  const addMutation = useMutation({
  mutationFn: createCategory, // <-- use "mutationFn" instead of first argument
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['categories'] });
  },
});

  const updateMutation = useMutation({    
  mutationFn: ({ id, Category }) => updateCategory(id, Category),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['categories'] });
  },
});

  const deleteMutation = useMutation({
    mutationFn:({id})=>deleteCategory(id),
    onSuccess:()=>{
      queryClient.invalidateQueries({queryKey:['categories']})
    }
  });

  return { data, isLoading, error, addMutation, updateMutation, deleteMutation };
};

