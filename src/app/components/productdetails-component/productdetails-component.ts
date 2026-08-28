import {
  ChangeDetectorRef,
  Component
} from '@angular/core';

import { Product } from '../../models/product';
import { ProductService } from '../../services/product-service';

@Component({
  selector: 'app-productdetails-component',
  standalone: false,
  templateUrl: './productdetails-component.html',
  styleUrl: './productdetails-component.css'
})
export class ProductdetailsComponent {

  productId: number | null = null;

  product: Product | null = null;

  message: string = '';

  isSearching: boolean = false;


  constructor(
    private productService: ProductService,
    private cdr: ChangeDetectorRef
  ) {
  }


  searchProduct(): void {

    this.product = null;
    this.message = '';


    if (
      this.productId === null
      || this.productId <= 0
    ) {

      this.message =
        'Please enter a valid Product ID';

      return;
    }


    this.isSearching = true;


    console.log(
      'Searching Product ID:',
      this.productId
    );


    this.productService
      .getProductById(this.productId)
      .subscribe({

        next: (product: Product) => {

          console.log(
            'Product received:',
            product
          );


          this.product = product;

          this.message = '';

          this.isSearching = false;


          this.cdr.detectChanges();
        },


        error: (error) => {

          console.error(
            'Product search error:',
            error
          );


          this.product = null;

          this.message =
            'Product not found';


          this.isSearching = false;


          this.cdr.detectChanges();
        }

      });
  }
}