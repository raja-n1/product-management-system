import { Category } from './category';

export class Product {

  productId: number;
  productName: string;
  productPrice: number;
  category: Category | null;

  constructor() {
    this.productId = 0;
    this.productName = '';
    this.productPrice = 0;
    this.category = null;
  }
}