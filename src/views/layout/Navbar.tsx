import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-white/80 backdrop-blur-xl border-b border-gray-200/50 shadow-sm' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 py-4 flex justify-between items-center max-w-7xl">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-violet-600 rounded-lg flex items-center justify-center font-bold text-white text-sm">SF</div>
          <span className="text-xl font-bold tracking-tight text-gray-900">StockFlow</span>
        </div>

        <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-600">
          <a href="#inicio" className="hover:text-gray-900 transition">Producto</a>
          <a href="#funciones" className="hover:text-gray-900 transition">Funciones</a>
          <a href="#metricas" className="hover:text-gray-900 transition">Precios</a>
        </div>

        <div className="hidden md:flex items-center space-x-3">
          <button className="text-sm font-medium text-gray-700 hover:text-gray-900 px-4 py-2 transition">
            Iniciar Sesión
          </button>
          <button className="bg-gray-900 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-gray-800 transition-all flex items-center group">
            Prueba Gratis <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        <button className="md:hidden text-gray-900" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
    </nav>
  );
};