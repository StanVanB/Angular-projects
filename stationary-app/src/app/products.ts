export interface Product {
  id: number;
  type: string;
}

export const STATIONARY_PRODUCTS: Product[] = [
  { id: 1, type: 'Book' },
  { id: 2, type: 'Pen' },
  { id: 3, type: 'Folder' }
];