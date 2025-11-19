import React, { useState } from 'react';
import { COMPANY_NAME } from '../constants';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-brand-dark text-white sticky top-0 z-50 shadow-lg border-b-4 border-brand-orange">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-3">
            {/* Logo Icon Representation */}
            <div className="relative">
               <i className="fas fa-lightbulb text-3xl text-brand-orange"></i>
               <i className="fas fa-pen absolute -bottom-1 -right-2 text-sm text-white bg-brand-dark p-0.5 rounded-full"></i>
            </div>
            <span className="font-bold text-2xl tracking-wider">
              {COMPANY_NAME} <span className="text-brand-orange font-light text-sm block md:inline md:ml-2 md:text-lg">COMUNICAÇÃO VISUAL</span>
            </span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <a href="#home" className="hover:text-brand-orange px-3 py-2 rounded-md text-sm font-medium transition-colors">Início</a>
              <a href="#products" className="hover:text-brand-orange px-3 py-2 rounded-md text-sm font-medium transition-colors">Produtos & Preços</a>
              <a href="#contact" className="bg-brand-orange text-brand-dark hover:bg-white hover:text-brand-orange px-4 py-2 rounded-md text-sm font-bold transition-all shadow-md">
                <i className="fab fa-whatsapp mr-2"></i>
                Contato
              </a>
            </div>
          </div>

          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              type="button"
              className="bg-brand-dark inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'} text-xl`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-brand-dark border-t border-gray-700">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#home" onClick={() => setIsMenuOpen(false)} className="hover:text-brand-orange block px-3 py-2 rounded-md text-base font-medium">Início</a>
            <a href="#products" onClick={() => setIsMenuOpen(false)} className="hover:text-brand-orange block px-3 py-2 rounded-md text-base font-medium">Produtos</a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)} className="text-brand-orange block px-3 py-2 rounded-md text-base font-bold">Fale Conosco</a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;