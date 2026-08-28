import {
  ChangeDetectorRef,
  Component,
  OnInit
} from '@angular/core';

import { Product } from '../../models/product';
import { Category } from '../../models/category';

import { ProductService } from '../../services/product-service';
import { CategoryService } from '../../services/category-service';

@Component({
  selector: 'app-addproduct-component',
  standalone: false,
  templateUrl: './addproduct-component.html',
  styleUrl: './addproduct-component.css'
})
export class AddproductComponent implements OnInit {

  product: Product = new Product();

  categoryList: Category[] = [];

  selectedCategoryId: number = 0;

  message: string = '';
  errorMessage: string = '';

  isSaving: boolean = false;

  constructor(
    private productService: ProductService,
    private categoryService: CategoryService,
    private cdr: ChangeDetectorRef
  ) {
  }

  ngOnInit(): void {

    this.loadCategories();
  }

  loadCategories(): void {

    this.categoryService
      .getCategories()
      .subscribe({

        next: (categories: Category[]) => {

          this.categoryList = categories;

          this.cdr.detectChanges();
        },

        error: (error) => {

          console.error(
            'Error loading categories:',
            error
          );

          this.errorMessage =
            'Unable to load categories';

          this.cdr.detectChanges();
        }

      });
  }


  addProduct(): void {

    this.message = '';
    this.errorMessage = '';


    if (this.selectedCategoryId === 0) {

      this.errorMessage =
        'Please select a category';

      return;
    }


    if (this.product.productPrice <= 0) {

      this.errorMessage =
        'Product price must be greater than zero';

      return;
    }


    const selectedCategory =
      this.categoryList.find(
        category =>
          category.categoryId ===
          Number(this.selectedCategoryId)
      );


    if (!selectedCategory) {

      this.errorMessage =
        'Selected category does not exist';

      return;
    }


    /*
     * Angular sends the selected Category ID.
     * Backend will again verify it from DB.
     */
    const categoryReference =
      new Category();

    categoryReference.categoryId =
      selectedCategory.categoryId;


    this.product.category =
      categoryReference;


    this.isSaving = true;


    this.productService
      .addProduct(this.product)
      .subscribe({

        next: (savedProduct: Product) => {

          this.message =
            'Product '
            + savedProduct.productName
            + ' added successfully';

          this.product =
            new Product();

          this.selectedCategoryId = 0;

          this.isSaving = false;

          this.cdr.detectChanges();
        },

        error: (error) => {

          console.error(
            'Product add error:',
            error
          );

          this.errorMessage =
            error?.error?.message
            ?? 'Unable to add product';

          this.isSaving = false;

          this.cdr.detectChanges();
        }

      });
  }
}