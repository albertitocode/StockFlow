import type { IInventoryCategory, IPaymentMethod, IFeature } from '../types';

// Simulacion tabla en PostgreSQL
export const dbCategories: IInventoryCategory[] = [
  { id: 'cat-1', name: 'Electrónica', items: 1240, trend: 'up' },
  { id: 'cat-2', name: 'Papelería', items: 850, trend: 'down' },
  { id: 'cat-3', name: 'Limpieza', items: 430, trend: 'up' },
  { id: 'cat-4', name: 'Herramientas', items: 620, trend: 'up' },
  { id: 'cat-5', name: 'Mobiliario', items: 150, trend: 'down' },
  { id: 'cat-6', name: 'Insumos', items: 980, trend: 'up' },
];

export const dbPaymentMethods: IPaymentMethod[] = [
  { id: 'pay-1', name: 'Efectivo', icon: 'DollarSign' },
  { id: 'pay-2', name: 'Tarjeta Crédito', icon: 'CreditCard' },
  { id: 'pay-3', name: 'Transferencia', icon: 'Building2' },
  { id: 'pay-4', name: 'Caja Menor', icon: 'PiggyBank' },
];

export const dbFeatures: IFeature[] = [
  { id: '01', title: 'Rastreamos', desc: 'Cada producto en tiempo real con alertas de stock mínimo.', icon: 'PackageSearch' },
  { id: '02', title: 'Controlamos', desc: 'El flujo de caja, ingresos y egresos sin errores manuales.', icon: 'Wallet' },
  { id: '03', title: 'Proyectamos', desc: 'Reportes financieros e inventarios predictivos para crecer.', icon: 'BarChart3' },
];