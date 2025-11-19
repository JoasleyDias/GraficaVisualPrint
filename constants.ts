import { Product, UnitType } from './types';

export const COMPANY_PHONE = '5511910777888';
export const COMPANY_NAME = 'Visual Print';

export const PRODUCTS: Product[] = [
  // Lonas / Banners
  {
    id: '1',
    name: 'Lona Sem Acabamento 380g',
    price: 64.00,
    unit: UnitType.M2,
    category: 'banner',
    description: 'Material resistente ideal para fachadas e estruturas próprias.'
  },
  {
    id: '2',
    name: 'Lona Com Ilhós 380g',
    price: 78.00,
    unit: UnitType.M2,
    category: 'banner',
    description: 'Pronta para instalação com anéis metálicos reforçados.'
  },
  {
    id: '3',
    name: 'Lona Backlight 380g',
    price: 124.00,
    unit: UnitType.M2,
    category: 'banner',
    description: 'Translúcida, ideal para caixas de luz e luminosos.'
  },
  {
    id: '4',
    name: 'Banner',
    price: 78.00,
    unit: UnitType.M2,
    category: 'banner',
    description: 'Completo com bastão e corda para pendurar.'
  },
  {
    id: '5',
    name: 'Faixa',
    price: 76.00,
    unit: UnitType.M2,
    category: 'banner',
    description: 'Formato horizontal com acabamento para fixação.'
  },
  
  // Adesivos
  {
    id: '6',
    name: 'Adesivo Brilho',
    price: 70.00,
    unit: UnitType.M2,
    category: 'sticker',
    description: 'Acabamento brilhante, cores vivas.'
  },
  {
    id: '7',
    name: 'Adesivo Fosco',
    price: 70.00,
    unit: UnitType.M2,
    category: 'sticker',
    description: 'Acabamento fosco, não reflete luz (anti-reflexo).'
  },
  {
    id: '8',
    name: 'Adesivo Transparente',
    price: 90.00,
    unit: UnitType.M2,
    category: 'sticker',
    description: 'Ideal para vitrines e superfícies de vidro.'
  },
  {
    id: '9',
    name: 'Adesivo Perfurado',
    price: 126.00,
    unit: UnitType.M2,
    category: 'sticker',
    description: 'Visão unidirecional, ideal para vidros de carros e vitrines.'
  },

  // Rígidos
  {
    id: '10',
    name: 'Placa de PS 2mm',
    price: 306.00,
    unit: UnitType.M2,
    category: 'rigid',
    description: 'Poliestireno rígido, ideal para sinalização interna e externa.'
  },
  {
    id: '11',
    name: 'Cavalete 60x100',
    price: 230.00,
    unit: UnitType.UNIT,
    category: 'rigid',
    description: 'Estrutura em madeira ou metal com lona, dupla face.'
  },

  // Papelaria / Cartões
  {
    id: '12',
    name: 'Cartão de Visita (1000 un)',
    price: 150.00,
    unit: UnitType.FIXED_1000,
    category: 'paper',
    description: 'Frente e Verso colorido. Couchê 250g ou 300g.'
  },
  {
    id: '13',
    name: 'Cartão de Visita (500 un)',
    price: 120.00,
    unit: UnitType.FIXED_500,
    category: 'paper',
    description: 'Frente e Verso colorido. Pequenas tiragens.'
  },
  {
    id: '14',
    name: 'Crachá 8x5',
    price: 20.00,
    unit: UnitType.UNIT,
    category: 'paper',
    description: 'PVC Rígido, alta durabilidade.'
  }
];