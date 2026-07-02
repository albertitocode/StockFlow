import React from 'react';
import { motion } from 'framer-motion';
import { PackageSearch, Wallet, BarChart3 } from 'lucide-react';
import type { IFeature } from '../../models/types';

const iconMap: Record<string, React.FC<any>> = {
  PackageSearch,
  Wallet,
  BarChart3
};

interface FeaturesProps {
  features: IFeature[];
  isLoading: boolean;
}

export const Features: React.FC<FeaturesProps> = ({ features, isLoading }) => {
  return (
    <section id="funciones" className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-7xl">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold text-indigo-600 mb-3 uppercase tracking-wider">Funcionalidades Principales</p>
          <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">
            Diseñado para la eficiencia operativa
          </h2>
          <p className="text-gray-500 mt-4 text-lg">
            Automatiza procesos complejos y obtén visibilidad total de tus recursos.
          </p>
        </div>

        {isLoading ? (
           <div className="grid md:grid-cols-3 gap-8">
             {[...Array(3)].map((_, i) => (
               <div key={i} className="h-64 bg-gray-100 rounded-2xl animate-pulse"></div>
             ))}
           </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((item, idx) => {
              const IconComponent = iconMap[item.icon];
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.15 }}
                  viewport={{ once: true }}
                  className="group p-8 rounded-2xl border border-gray-200 hover:border-indigo-100 hover:shadow-lg hover:shadow-indigo-50 transition-all duration-300 bg-white"
                >
                  <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                    {IconComponent && <IconComponent size={24} />}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-500 leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};