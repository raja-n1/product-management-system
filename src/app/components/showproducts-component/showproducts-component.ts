import {
  ChangeDetectorRef,
  Component,
  OnInit
} from '@angular/core';

import { Product } from '../../models/product';
import { ProductService } from '../../services/product-service';

@Component({
  selector: 'app-showproducts-component',
  standalone: false,
  templateUrl: './showproducts-component.html',
  styleUrl: './showproducts-component.css'
})
export class ShowproductsComponent implements OnInit {

  productList: Product[] = [];

  isLoading: boolean = false;

  errorMessage: string = '';

  constructor(
    private productService: ProductService,
    private cdr: ChangeDetectorRef
  ) {
  }


  ngOnInit(): void {

    this.loadProducts();
  }


  loadProducts(): void {

    this.isLoading = true;
    this.errorMessage = '';


    this.productService
      .getProducts()
      .subscribe({

        next: (products: Product[]) => {

          this.productList = products;

          this.isLoading = false;

          this.cdr.detectChanges();
        },

        error: (error) => {

          console.error(
            'Product loading error:',
            error
          );

          this.errorMessage =
            'Unable to load products';

          this.isLoading = false;

          this.cdr.detectChanges();
        }

      });
  }
}