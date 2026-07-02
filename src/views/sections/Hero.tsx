import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, ArrowUpRight, ArrowDownRight, CircleDot } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section id="inicio" className="relative bg-gradient-to-b from-slate-50 to-white pt-32 pb-20 overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Texto de la izquierda */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 text-indigo-700 text-sm font-medium border border-indigo-100">
              <CircleDot className="w-4 h-4" /> Nuevo: Reportes Predictivos
            </span>
            
            <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 leading-[1.1]">
              Tu inventario y finanzas,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
                en un solo lugar.
              </span>
            </h1>
            
            <p className="text-lg text-gray-500 leading-relaxed max-w-lg">
              Olvídate del caos. Sincroniza tu almacén con tu flujo de caja en tiempo real y toma decisiones basadas en datos, no en suposiciones.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button className="bg-gray-900 text-white px-8 py-3.5 rounded-full text-sm font-medium hover:bg-gray-800 transition-all shadow-lg shadow-gray-900/20">
                Comenzar Gratis por 14 días
              </button>
              <button className="border border-gray-300 text-gray-700 px-8 py-3.5 rounded-full text-sm font-medium hover:border-gray-400 hover:bg-gray-50 transition-all">
                Ver Demostración
              </button>
            </div>
          </motion.div>

          {/* Mockup de Dashboard a la derecha */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="bg-white rounded-2xl shadow-2xl shadow-gray-200/50 border border-gray-100 p-6 space-y-6">
              {/* Header del dashboard */}
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-gray-500">Flujo de Caja de Enero</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">$45,230.00</p>
                </div>
                <div className="flex items-center gap-2 text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full text-sm font-semibold">
                  <TrendingUp className="w-4 h-4" /> +12.5%
                </div>
              </div>

              {/* Gráfico de barras falso */}
              <div className="flex items-end justify-between h-32 pt-4 border-t border-gray-100">
                {[40, 65, 45, 80, 55, 90, 75].map((h, i) => (
                  <div key={i} className="flex-1 mx-1.5 flex flex-col items-center gap-2">
                    <div 
                      className="w-full rounded-md bg-gradient-to-t from-indigo-600 to-violet-400 opacity-80" 
                      style={{ height: `${h}%` }}
                    ></div>
                    <span className="text-[10px] text-gray-400 font-medium">
                      {['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul'][i]}
                    </span>
                  </div>
                ))}
              </div>

              {/* Lista de transacciones falsas */}
              <div className="space-y-3 pt-2">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Últimos movimientos</p>
                {[
                  { name: 'Venta Catálogo Electrónica', amount: '+$1,250', type: 'in' },
                  { name: 'Compra Proveedor Papelería', amount: '-$430', type: 'out' },
                ].map((tx, i) => (
                  <div key={i} className="flex items-center justify-between py-2">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${tx.type === 'in' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-500'}`}>
                        {tx.type === 'in' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                      </div>
                      <span className="text-sm text-gray-700 font-medium">{tx.name}</span>
                    </div>
                    <span className={`text-sm font-bold ${tx.type === 'in' ? 'text-gray-900' : 'text-gray-500'}`}>{tx.amount}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Elemento decorativo de fondo */}
            <div className="absolute -z-10 top-10 left-10 right-10 bottom-10 bg-gradient-to-tr from-indigo-200 to-violet-200 rounded-2xl blur-3xl opacity-40"></div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};