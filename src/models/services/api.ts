import { dbCategories, dbPaymentMethods, dbFeatures } from './database';
import type { IInventoryCategory, IPaymentMethod, IFeature } from '../types';

// simular latencia de red (ej. 3G lento)
const simulateNetworkDelay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// --- GET ENDPOINTS ---

export const getInventoryCategories = async (): Promise<IInventoryCategory[]> => {
  await simulateNetworkDelay(1500); // Simula que tarda 1.5s en llegar del servidor
  // TODO: REEMPLAZAR POR: const res = await fetch('/api/inventory'); return res.json();
  return dbCategories;
};

export const getPaymentMethods = async (): Promise<IPaymentMethod[]> => {
  await simulateNetworkDelay(1200);
  // TODO: REEMPLAZAR POR: const res = await fetch('/api/payments'); return res.json();
  return dbPaymentMethods;
};

export const getFeatures = async (): Promise<IFeature[]> => {
  await simulateNetworkDelay(800);
  return dbFeatures;
};