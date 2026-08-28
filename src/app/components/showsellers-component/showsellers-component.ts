import {
  ChangeDetectorRef,
  Component,
  OnInit
} from '@angular/core';

import { Seller } from '../../models/seller';
import { SellerService } from '../../services/seller-service';

@Component({
  selector: 'app-showsellers-component',
  standalone: false,
  templateUrl: './showsellers-component.html',
  styleUrl: './showsellers-component.css'
})
export class ShowsellersComponent implements OnInit {

  sellerList: Seller[] = [];

  isLoading: boolean = false;

  constructor(
    private sellerService: SellerService,
    private cdr: ChangeDetectorRef
  ) {
  }

  ngOnInit(): void {

    this.loadSellers();
  }

  loadSellers(): void {

    this.isLoading = true;

    this.sellerService
      .getSellers()
      .subscribe({

        next: (sellers: Seller[]) => {

          this.sellerList = sellers;

          this.isLoading = false;

          this.cdr.detectChanges();
        },

        error: (error) => {

          console.error(
            'Seller loading error:',
            error
          );

          this.isLoading = false;

          this.cdr.detectChanges();
        }

      });
  }
}