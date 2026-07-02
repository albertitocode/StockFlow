import React from 'react';
import { Navbar } from './views/layout/Navbar';
import { Footer } from './views/layout/Footer';
import { Hero } from './views/sections/Hero';
import { Features } from './views/sections/Features';
import { Metrics } from './views/sections/Metrics';
import { useInventory } from './controllers/useInventory';
import { useAppData } from './controllers/useAppData';

const App: React.FC = () => {
  // Controladores (Consumen el Model)
  const { categories, paymentMethods, isLoading: isLoadingInventory } = useInventory();
  const { features, isLoading: isLoadingFeatures } = useAppData();

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      <Navbar />
      <Hero />
      
      <Features 
        features={features} 
        isLoading={isLoadingFeatures} 
      />
      
      <Metrics 
        categories={categories} 
        paymentMethods={paymentMethods} 
        isLoading={isLoadingInventory} 
      />

      {/* Botón flotante agregado aquí por sencillez */}
      <a
        href="#inicio"
        className="fixed bottom-10 right-10 bg-emerald-500 text-white p-5 rounded-full shadow-[0_20px_50px_rgba(16,185,129,0.3)] hover:bg-emerald-600 transition-all transform hover:scale-110 z-[60] flex items-center group"
      >
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 whitespace-nowrap font-bold px-0 group-hover:px-4">
          Ver Demo en Vivo
        </span>
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
      </a>

      <Footer />
    </div>
  );
};

export default App;