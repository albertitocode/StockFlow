export interface IInventoryCategory {
  id: string;
  name: string;
  items: number;
  trend: 'up' | 'down';
}

export interface IPaymentMethod {
  id: string;
  name: string;
  icon: 'DollarSign' | 'CreditCard' | 'Building2' | 'PiggyBank';
}

export interface IFeature {
  id: string;
  title: string;
  desc: string;
  icon: 'PackageSearch' | 'Wallet' | 'BarChart3';
}