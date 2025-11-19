import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import Footer from './components/Footer';
import { PRODUCTS } from './constants';
import { Product } from './types';

const App: React.FC = () => {
  const [filter, setFilter] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'Todos' },
    { id: 'banner', label: 'Lonas & Faixas' },
    { id: 'sticker', label: 'Adesivos' },
    { id: 'rigid', label: 'Rígidos' },
    { id: 'paper', label: 'Papelaria' },
  ];

  const filteredProducts: Product[] = filter === 'all' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === filter);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <Hero />
      
      <main id="products" className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <div className="text-center mb-12">
          <span className="text-brand-orange font-bold tracking-wider uppercase text-sm">Nossos Preços</span>
          <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mt-2">Catálogo de Produtos</h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Selecione o material desejado e utilize nossa calculadora integrada para obter uma estimativa de valor instantânea.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                filter === cat.id
                  ? 'bg-brand-orange text-brand-dark shadow-lg transform scale-105'
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-100'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <i className="fas fa-search text-4xl text-gray-300 mb-4"></i>
            <p className="text-gray-500">Nenhum produto encontrado nesta categoria.</p>
          </div>
        )}
      </main>

      {/* Feature Highlights Section */}
      <section className="bg-white py-16 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
               <div className="w-16 h-16 bg-orange-100 text-brand-orange rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                 <i className="fas fa-thumbs-up"></i>
               </div>
               <h3 className="text-xl font-bold text-brand-dark mb-2">Qualidade Premium</h3>
               <p className="text-gray-500">Impressão de alta resolução e materiais duráveis para o seu negócio.</p>
            </div>
             <div className="p-6">
               <div className="w-16 h-16 bg-orange-100 text-brand-orange rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                 <i className="fas fa-bolt"></i>
               </div>
               <h3 className="text-xl font-bold text-brand-dark mb-2">Agilidade</h3>
               <p className="text-gray-500">Prazos otimizados para que você não perca tempo.</p>
            </div>
             <div className="p-6">
               <div className="w-16 h-16 bg-orange-100 text-brand-orange rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                 <i className="fas fa-hand-holding-usd"></i>
               </div>
               <h3 className="text-xl font-bold text-brand-dark mb-2">Melhor Custo-Benefício</h3>
               <p className="text-gray-500">Preços justos e transparentes. O que você vê é o que você paga.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default App;