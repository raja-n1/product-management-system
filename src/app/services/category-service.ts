import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Category } from '../models/category';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  private baseCategoryApiURL =
    'http://localhost:8080/api/v1/category';

  constructor(private http: HttpClient) {
  }

  addCategory(category: Category): Observable<Category> {

    return this.http.post<Category>(
      this.baseCategoryApiURL + '/addcategory',
      category
    );
  }

  getCategories(): Observable<Category[]> {

    return this.http.get<Category[]>(
      this.baseCategoryApiURL + '/showcategories'
    );
  }

  getCategoryById(categoryId: number): Observable<Category> {

    return this.http.get<Category>(
      this.baseCategoryApiURL + '/category/' + categoryId
    );
  }
}