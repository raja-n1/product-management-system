import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Seller } from '../models/seller';

@Injectable({
  providedIn: 'root'
})
export class SellerService {

  private baseSellerApiURL =
    'http://localhost:8080/api/v1/seller';

  constructor(private http: HttpClient) {
  }

  addSeller(
    newSeller: Seller
  ): Observable<Seller> {

    return this.http.post<Seller>(
      this.baseSellerApiURL + '/addseller',
      newSeller
    );
  }

  getSellers(): Observable<Seller[]> {

    return this.http.get<Seller[]>(
      this.baseSellerApiURL + '/showsellers'
    );
  }

  getSellerById(
    sellerId: string
  ): Observable<Seller> {

    return this.http.get<Seller>(
      this.baseSellerApiURL
      + '/seller/'
      + sellerId
    );
  }
}