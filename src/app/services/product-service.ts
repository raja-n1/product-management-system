import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private baseProductApiURL =
    'http://localhost:8080/api/v1/product';

  constructor(private http: HttpClient) {
  }


  addProduct(product: Product): Observable<Product> {

    return this.http.post<Product>(
      this.baseProductApiURL + '/addproduct',
      product
    );
  }


  getProducts(): Observable<Product[]> {

    return this.http.get<Product[]>(
      this.baseProductApiURL + '/showproducts'
    );
  }


  getProductById(productId: number): Observable<Product> {

    return this.http.get<Product>(
      this.baseProductApiURL + '/' + productId
    );
  }
}