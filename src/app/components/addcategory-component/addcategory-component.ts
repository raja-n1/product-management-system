import {
  ChangeDetectorRef,
  Component
} from '@angular/core';

import { Category } from '../../models/category';
import { CategoryService } from '../../services/category-service';

@Component({
  selector: 'app-addcategory-component',
  standalone: false,
  templateUrl: './addcategory-component.html',
  styleUrl: './addcategory-component.css'
})
export class AddcategoryComponent {

  category: Category = new Category();

  message: string = '';
  errorMessage: string = '';

  isSaving: boolean = false;

  constructor(
    private categoryService: CategoryService,
    private cdr: ChangeDetectorRef
  ) {
  }

  addCategory(): void {

    this.message = '';
    this.errorMessage = '';

    this.isSaving = true;

    this.categoryService
      .addCategory(this.category)
      .subscribe({

        next: (savedCategory: Category) => {

          this.message =
            'Category added successfully. ID: '
            + savedCategory.categoryId;

          this.category = new Category();

          this.isSaving = false;

          // Important in your current Angular setup
          this.cdr.detectChanges();
        },

        error: (error) => {

          console.error('Category add error:', error);

          this.errorMessage =
            'Unable to add category. Please check the entered data.';

          this.isSaving = false;

          this.cdr.detectChanges();
        }
      });
  }
}