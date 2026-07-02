import { useState, useEffect } from 'react';
import type { IInventoryCategory, IPaymentMethod } from '../models/types';
import { getInventoryCategories, getPaymentMethods } from '../models/services/api';

interface InventoryControllerState {
  categories: IInventoryCategory[];
  paymentMethods: IPaymentMethod[];
  isLoading: boolean;
  error: string | null;
}

export const useInventory = () => {
  const [state, setState] = useState<InventoryControllerState>({
    categories: [],
    paymentMethods: [],
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Disparamos las peticiones al "backend" en paralelo
        const [categoriesData, paymentsData] = await Promise.all([
          getInventoryCategories(),
          getPaymentMethods(),
        ]);
        
        setState({
          categories: categoriesData,
          paymentMethods: paymentsData,
          isLoading: false,
          error: null,
        });
      } catch (err) {
        setState(prev => ({ ...prev, isLoading: false, error: 'Error al cargar los datos del inventario' }));
      }
    };

    fetchData();
  }, []);

  return state; // Retorna exactamente lo que la Vista necesita
};