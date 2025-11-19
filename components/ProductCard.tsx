import React, { useState, useMemo } from 'react';
import { Product, UnitType } from '../types';
import { COMPANY_PHONE } from '../constants';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [width, setWidth] = useState<string>('');
  const [height, setHeight] = useState<string>('');
  const [quantity, setQuantity] = useState<string>('1');

  const calculatedPrice = useMemo(() => {
    const qty = parseFloat(quantity) || 0;
    if (product.unit === UnitType.M2) {
      const w = parseFloat(width) || 0;
      const h = parseFloat(height) || 0;
      // Minimum 1m2 charge logic is common in print shops, but strict math used here for transparency
      const area = w * h;
      return area * product.price * qty;
    } else {
      return product.price * qty;
    }
  }, [product.unit, product.price, width, height, quantity]);

  const handleWhatsAppClick = () => {
    let message = `Olá Visual Print! Gostaria de um orçamento para:\n\n*${product.name}*`;
    
    if (product.unit === UnitType.M2) {
        message += `\nMedida: ${width}m x ${height}m`;
        message += `\nÁrea Total: ${(parseFloat(width || '0') * parseFloat(height || '0')).toFixed(2)}m²`;
    }
    
    message += `\nQuantidade: ${quantity}`;
    message += `\nValor Estimado: R$ ${calculatedPrice.toFixed(2)}`;
    message += `\n\nPodemos prosseguir?`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${COMPANY_PHONE}?text=${encodedMessage}`, '_blank');
  };

  const isM2 = product.unit === UnitType.M2;
  const isValid = isM2 
    ? (parseFloat(width) > 0 && parseFloat(height) > 0 && parseFloat(quantity) > 0)
    : (parseFloat(quantity) > 0);

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-100 flex flex-col h-full">
      <div className="p-5 flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-brand-dark leading-tight">{product.name}</h3>
          <span className="bg-brand-orange/10 text-brand-orange text-xs font-bold px-2 py-1 rounded-full whitespace-nowrap">
            {product.category.toUpperCase()}
          </span>
        </div>
        <p className="text-gray-500 text-sm mb-4 min-h-[40px]">{product.description}</p>
        
        <div className="text-2xl font-bold text-brand-dark mb-4">
          R$ {product.price.toFixed(2)} <span className="text-sm font-normal text-gray-400">/ {product.unit}</span>
        </div>

        {/* Calculator Inputs */}
        <div className="bg-gray-50 p-4 rounded-lg space-y-3 border border-gray-200">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Simular Orçamento</p>
          
          {isM2 && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-gray-600 mb-1">Largura (m)</label>
                <input
                  type="number"
                  step="0.1"
                  value={width}
                  onChange={(e) => setWidth(e.target.value)}
                  placeholder="0.00"
                  className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">Altura (m)</label>
                <input
                  type="number"
                  step="0.1"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  placeholder="0.00"
                  className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none text-sm"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs text-gray-600 mb-1">
               {product.unit === UnitType.FIXED_1000 || product.unit === UnitType.FIXED_500 ? 'Quantidade de Kits' : 'Quantidade'}
            </label>
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none text-sm"
            />
          </div>

          <div className="pt-2 mt-2 border-t border-gray-200 flex justify-between items-center">
             <span className="text-xs text-gray-500">Total Estimado:</span>
             <span className="text-lg font-bold text-brand-dark">
               R$ {calculatedPrice.toFixed(2)}
             </span>
          </div>
        </div>
      </div>

      <div className="p-4 bg-gray-50 border-t border-gray-100">
        <button
          onClick={handleWhatsAppClick}
          disabled={!isValid}
          className={`w-full flex items-center justify-center gap-2 py-3 rounded-lg font-bold transition-all ${
            isValid 
            ? 'bg-green-500 hover:bg-green-600 text-white shadow-md transform hover:-translate-y-0.5' 
            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          <i className="fab fa-whatsapp text-xl"></i>
          Solicitar Orçamento
        </button>
      </div>
    </div>
  );
};

export default ProductCard;