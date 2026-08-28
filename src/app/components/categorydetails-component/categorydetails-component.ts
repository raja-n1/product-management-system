import {
  ChangeDetectorRef,
  Component
} from '@angular/core';

import { Category } from '../../models/category';
import { CategoryService } from '../../services/category-service';

@Component({
  selector: 'app-categorydetails-component',
  standalone: false,
  templateUrl: './categorydetails-component.html',
  styleUrl: './categorydetails-component.css'
})
export class CategorydetailsComponent {

  categoryId: number = 0;

  category: Category | null = null;

  message: string = '';

  constructor(
    private categoryService: CategoryService,
    private cdr: ChangeDetectorRef
  ) {
  }

  searchCategory(): void {

    this.category = null;
    this.message = '';

    this.categoryService
      .getCategoryById(this.categoryId)
      .subscribe({

        next: (category: Category) => {

          this.category = category;

          this.cdr.detectChanges();
        },

        error: (error) => {

          console.error(error);

          this.message = 'Category not found';

          this.cdr.detectChanges();
        }
      });
  }
}