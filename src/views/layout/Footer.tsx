import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 py-12">
      <div className="container mx-auto px-6 max-w-7xl flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-gradient-to-br from-indigo-600 to-violet-600 rounded-md flex items-center justify-center font-bold text-white text-[10px]">SF</div>
          <span className="text-sm font-bold text-gray-900">StockFlow</span>
        </div>
        <p className="text-sm text-gray-500">
          © 2026 StockFlow S.A.S. Todos los derechos reservados.
        </p>
        <div className="flex gap-6 text-sm text-gray-500">
          <a href="#" className="hover:text-gray-900 transition">Privacidad</a>
          <a href="#" className="hover:text-gray-900 transition">Términos</a>
        </div>
      </div>
    </footer>
  );
};