import React from 'react';
import { COMPANY_NAME, COMPANY_PHONE } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-brand-dark text-white border-t-4 border-brand-orange">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
                <i className="fas fa-lightbulb text-brand-orange text-xl"></i>
                <h3 className="text-xl font-bold">{COMPANY_NAME}</h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Sua parceira ideal em comunicação visual. Trazemos cor e vida para o seu negócio com materiais de alta qualidade e preços competitivos.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 border-b border-gray-700 pb-2 w-max">Links Rápidos</h3>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-400 hover:text-brand-orange transition-colors">Início</a></li>
              <li><a href="#products" className="text-gray-400 hover:text-brand-orange transition-colors">Produtos</a></li>
              <li><a href={`https://wa.me/${COMPANY_PHONE}`} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-brand-orange transition-colors">Whatsapp</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4 border-b border-gray-700 pb-2 w-max">Contato</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white">
                  <i className="fab fa-whatsapp"></i>
                </div>
                <a href={`https://wa.me/${COMPANY_PHONE}`} className="hover:text-brand-orange transition-colors font-medium">
                  (11) 91077-7888
                </a>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center text-white">
                  <i className="fas fa-map-marker-alt"></i>
                </div>
                <span className="text-gray-400 text-sm">São Paulo, SP</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center text-white">
                   <i className="fas fa-envelope"></i>
                </div>
                <span className="text-gray-400 text-sm">contato@visualprint.com.br</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} {COMPANY_NAME}. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;