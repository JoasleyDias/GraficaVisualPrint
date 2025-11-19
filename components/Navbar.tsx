import React from 'react';
import { COMPANY_NAME } from '../constants';

const Navbar: React.FC = () => {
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
          
          <div>
            <a href="#contact" className="bg-brand-orange text-brand-dark hover:bg-white hover:text-brand-orange px-4 py-2 rounded-md text-sm font-bold transition-all shadow-md flex items-center">
              <i className="fab fa-whatsapp mr-2"></i>
              Contato
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;