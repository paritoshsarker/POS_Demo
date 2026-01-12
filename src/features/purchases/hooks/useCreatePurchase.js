import React from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {createPurchase} from '../../../api/purchaseApi';

export const useCreatePurchase = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createPurchase,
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