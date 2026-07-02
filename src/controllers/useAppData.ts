import { useState, useEffect } from 'react';
import type { IFeature } from '../models/types';
import { getFeatures } from '../models/services/api';

interface AppDataState {
  features: IFeature[];
  isLoading: boolean;
}

export const useAppData = () => {
  const [state, setState] = useState<AppDataState>({
    features: [],
    isLoading: true,
  });

  useEffect(() => {
    const fetchFeatures = async () => {
      try {
        const data = await getFeatures();
        setState({ features: data, isLoading: false });
      } catch (error) {
        console.error(error);
        setState(prev => ({ ...prev, isLoading: false }));
      }
    };

    fetchFeatures();
  }, []);

  return state;
};