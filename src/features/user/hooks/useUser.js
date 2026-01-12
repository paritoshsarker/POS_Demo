import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  fetchUsers,
  fetchUsersById,
  createUsers,
  updateUsers,
  deleteUsers
}
  from '../../../api/userApi'


 export const useUser = () => {
   const queryClient = useQueryClient();

  const { data, isLoading, error } = useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers
  });

  const addMutation = useMutation({
    mutationFn: createUsers, // <-- use "mutationFn" instead of first argument
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });


  const updateMutation = useMutation({
    mutationFn: ({ id, User }) => updateUsers(id, User),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: ({ id }) => deleteUsers(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] })
    }
  });
  return { data, isLoading, error, addMutation, updateMutation, deleteMutation };
}
 
 