import {
  ChangeDetectorRef,
  Component,
  OnInit
} from '@angular/core';

import { Category } from '../../models/category';
import { CategoryService } from '../../services/category-service';

@Component({
  selector: 'app-showcategories-component',
  standalone: false,
  templateUrl: './showcategories-component.html',
  styleUrl: './showcategories-component.css'
})
export class ShowcategoriesComponent implements OnInit {

  categoryList: Category[] = [];

  isLoading: boolean = false;

  constructor(
    private categoryService: CategoryService,
    private cdr: ChangeDetectorRef
  ) {
  }

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {

    this.isLoading = true;

    this.categoryService
      .getCategories()
      .subscribe({

        next: (categories: Category[]) => {

          this.categoryList = categories;

          this.isLoading = false;

          this.cdr.detectChanges();
        },

        error: (error) => {

          console.error(
            'Error loading categories:',
            error
          );

          this.isLoading = false;

          this.cdr.detectChanges();
        }
      });
  }
}