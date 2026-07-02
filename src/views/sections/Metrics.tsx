import React from 'react';
import { motion } from 'framer-motion';
import { PackageSearch, TrendingUp, TrendingDown, DollarSign, CreditCard, Building2, PiggyBank } from 'lucide-react';
import type { IInventoryCategory, IPaymentMethod } from '../../models/types';

const iconMap: Record<string, React.FC<any>> = {
  DollarSign, CreditCard, Building2, PiggyBank
};

interface MetricsProps {
  categories: IInventoryCategory[];
  paymentMethods: IPaymentMethod[];
  isLoading: boolean;
}

export const Metrics: React.FC<MetricsProps> = ({ categories, paymentMethods, isLoading }) => {
  return (
    <section id="metricas" className="py-24 bg-slate-50 border-y border-gray-100">
      <div className="container mx-auto px-6 max-w-7xl">
        
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Columna de Inventario (Tabla limpia) */}
          <div className="flex-1 bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <PackageSearch className="w-5 h-5 text-gray-400" />
                <h3 className="font-bold text-gray-900">Niveles de Inventario</h3>
              </div>
              <span className="text-xs bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-full font-medium">Tiempo Real</span>
            </div>
            
            <div className="p-6">
              {isLoading ? (
                <div className="space-y-4">
                  {[...Array(4)].map((_, i) => <div key={i} className="h-12 bg-gray-50 rounded-lg animate-pulse"></div>)}
                </div>
              ) : (
                <ul className="space-y-3">
                  {categories.map((cat) => (
                    <motion.li 
                      key={cat.id} 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors"
                    >
                      <span className="text-sm font-medium text-gray-700">{cat.name}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-bold text-gray-900">{cat.items} uds</span>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${cat.trend === 'up' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-500'}`}>
                          {cat.trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Columna de Finanzas */}
          <div className="lg:w-96 space-y-8">
            
            {/* Caja de Métodos de Pago */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-5">Control de Egresos</h3>
              {isLoading ? (
                <div className="grid grid-cols-2 gap-4">
                  {[...Array(4)].map((_, i) => <div key={i} className="h-16 bg-gray-50 rounded-lg animate-pulse"></div>)}
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  {paymentMethods.map((metodo) => {
                    const IconComponent = iconMap[metodo.icon];
                    return (
                      <div key={metodo.id} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                        <div className="text-indigo-600">
                          {IconComponent && <IconComponent className="w-5 h-5" />}
                        </div>
                        <span className="text-xs font-semibold text-gray-700 leading-tight">{metodo.name}</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Caja de CTA */}
            <div className="bg-gradient-to-br from-indigo-600 to-violet-600 rounded-2xl p-6 text-white">
              <h4 className="text-xl font-bold mb-2">¿Listo para ordenar tu negocio?</h4>
              <p className="text-indigo-100 text-sm mb-6 leading-relaxed">
                Reduce un 60% el tiempo de conciliación contable.
              </p>
              <button className="w-full bg-white text-indigo-700 py-3 rounded-xl font-bold text-sm hover:bg-indigo-50 transition-colors">
                Crear Cuenta Gratis
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};