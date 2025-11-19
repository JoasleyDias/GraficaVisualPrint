import React from 'react';
import { COMPANY_PHONE } from '../constants';

const Hero: React.FC = () => {
  return (
    <div id="home" className="relative bg-brand-dark overflow-hidden">
      {/* Abstract Background Pattern */}
      <div className="absolute inset-0 opacity-10">
          <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0 100 L100 0 L100 100 Z" fill="#FBAF3F" />
          </svg>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 text-center md:text-left z-10">
          <div className="inline-block bg-brand-orange text-brand-dark font-bold px-4 py-1 rounded-full text-sm mb-6 animate-pulse">
            <i className="fas fa-star mr-2"></i> Qualidade Garantida
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
            Dê vida às suas <br/>
            <span className="text-brand-orange">Ideias</span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl mb-8 max-w-lg mx-auto md:mx-0">
            Especialistas em banners, adesivos, fachadas e material gráfico. 
            Rapidez e qualidade que o seu negócio merece.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a 
              href="#products"
              className="bg-brand-orange text-brand-dark px-8 py-4 rounded-lg font-bold text-lg shadow-lg hover:bg-white hover:text-brand-orange transition-all transform hover:-translate-y-1 text-center"
            >
              Ver Preços
            </a>
            <a 
              href={`https://wa.me/${COMPANY_PHONE}`}
              target="_blank" 
              rel="noreferrer"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white hover:text-brand-dark transition-all text-center flex items-center justify-center gap-2"
            >
              <i className="fab fa-whatsapp"></i> Falar com Atendente
            </a>
          </div>
        </div>
        
        {/* Decorative Image/Icon Area */}
        <div className="md:w-1/2 mt-12 md:mt-0 flex justify-center relative">
            <div className="w-64 h-64 md:w-96 md:h-96 bg-brand-orange rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(251,175,63,0.3)]">
                <div className="text-brand-dark text-9xl">
                    <i className="fas fa-print"></i>
                </div>
            </div>
            
            {/* Floating Cards */}
            <div className="absolute top-0 right-10 bg-white p-4 rounded-lg shadow-xl hidden lg:block transform rotate-6">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600"><i className="fas fa-image"></i></div>
                    <div>
                        <p className="text-xs text-gray-500">Banners</p>
                        <p className="font-bold text-gray-800">Alta Resolução</p>
                    </div>
                </div>
            </div>
             <div className="absolute bottom-0 left-10 bg-white p-4 rounded-lg shadow-xl hidden lg:block transform -rotate-3">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600"><i className="fas fa-check"></i></div>
                    <div>
                        <p className="text-xs text-gray-500">Entregas</p>
                        <p className="font-bold text-gray-800">Rápidas</p>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;