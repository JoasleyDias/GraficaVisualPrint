export enum UnitType {
  M2 = 'M²',
  UNIT = 'unidade',
  FIXED_1000 = '1000 Unidades',
  FIXED_500 = '500 Unidades'
}

export interface Product {
  id: string;
  name: string;
  price: number;
  unit: UnitType;
  category: 'banner' | 'sticker' | 'rigid' | 'paper' | 'other';
  description?: string;
}

export interface CartItem extends Product {
  width?: number;
  height?: number;
  quantity: number;
  totalPrice: number;
}