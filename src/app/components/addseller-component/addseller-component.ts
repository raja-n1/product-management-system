import {
  ChangeDetectorRef,
  Component,
  OnInit
} from '@angular/core';

import { Seller } from '../../models/seller';
import { Product } from '../../models/product';

import { SellerService } from '../../services/seller-service';
import { ProductService } from '../../services/product-service';

@Component({
  selector: 'app-addseller-component',
  standalone: false,
  templateUrl: './addseller-component.html',
  styleUrl: './addseller-component.css'
})
export class AddsellerComponent implements OnInit {

  seller: Seller = new Seller();

  productList: Product[] = [];

  selectedProductId: number = 0;

  message: string = '';
  errorMessage: string = '';

  isSaving: boolean = false;

  constructor(
    private sellerService: SellerService,
    private productService: ProductService,
    private cdr: ChangeDetectorRef
  ) {
  }


  ngOnInit(): void {

    this.loadProducts();
  }


  loadProducts(): void {

    this.productService
      .getProducts()
      .subscribe({

        next: (products: Product[]) => {

          this.productList = products;

          this.cdr.detectChanges();
        },

        error: (error) => {

          console.error(
            'Product loading failed:',
            error
          );

          this.errorMessage =
            'Unable to load products';

          this.cdr.detectChanges();
        }

      });
  }


  addProductToSeller(): void {

    this.message = '';
    this.errorMessage = '';

    if (this.selectedProductId === 0) {

      this.errorMessage =
        'Please select a product';

      return;
    }


    const selectedProduct =
      this.productList.find(
        product =>
          product.productId ===
          Number(this.selectedProductId)
      );


    if (!selectedProduct) {

      this.errorMessage =
        'Selected product does not exist';

      return;
    }


    const alreadySelected =
      this.seller.products.some(
        product =>
          product.productId ===
          selectedProduct.productId
      );


    if (alreadySelected) {

      this.errorMessage =
        'This product is already selected';

      return;
    }


    const productReference =
      new Product();

    productReference.productId =
      selectedProduct.productId;


    this.seller.products.push(
      productReference
    );


    this.selectedProductId = 0;
  }


  removeProduct(
    productId: number
  ): void {

    this.seller.products =
      this.seller.products.filter(
        product =>
          product.productId !==
          productId
      );
  }


  getProductName(
    productId: number
  ): string {

    return this.productList
      .find(
        product =>
          product.productId === productId
      )
      ?.productName ?? 'Product';
  }


  addSeller(): void {

    this.message = '';
    this.errorMessage = '';


    if (this.seller.products.length === 0) {

      this.errorMessage =
        'Select at least one product';

      return;
    }


    this.isSaving = true;


    this.sellerService
      .addSeller(this.seller)
      .subscribe({

        next: (savedSeller: Seller) => {

          this.message =
            'Seller '
            + savedSeller.sellerId
            + ' added successfully';

          this.seller = new Seller();

          this.selectedProductId = 0;

          this.isSaving = false;

          this.cdr.detectChanges();
        },

        error: (error) => {

          console.error(
            'Seller add error:',
            error
          );

          this.errorMessage =
            error?.error?.message
            ?? 'Unable to add seller';

          this.isSaving = false;

          this.cdr.detectChanges();
        }

      });
  }
}