import { Product } from './product';

export class Seller {

  sellerId: string;
  sellerName: string;
  sellerEmail: string;
  products: Product[];

  constructor() {
    this.sellerId = '';
    this.sellerName = '';
    this.sellerEmail = '';
    this.products = [];
  }
}