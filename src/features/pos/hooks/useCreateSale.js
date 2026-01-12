import React from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {createSale} from '../../../api/salesApi';

export const useCreateSale = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createSale,
    onSuccess: (data) => {
      // Optionally refresh sales list
      queryClient.invalidateQueries(['sales']);
      console.log('Sale created successfully', data);
    },
    onError: (error) => {
      console.error('Error creating sale', error);
    },
  });
};