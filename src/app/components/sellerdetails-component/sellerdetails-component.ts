import {
  ChangeDetectorRef,
  Component
} from '@angular/core';

import { Seller } from '../../models/seller';
import { SellerService } from '../../services/seller-service';

@Component({
  selector: 'app-sellerdetails-component',
  standalone: false,
  templateUrl: './sellerdetails-component.html',
  styleUrl: './sellerdetails-component.css'
})
export class SellerdetailsComponent {

  sellerId: string = '';

  seller: Seller | null = null;

  message: string = '';

  constructor(
    private sellerService: SellerService,
    private cdr: ChangeDetectorRef
  ) {
  }

  searchSeller(): void {

    this.seller = null;
    this.message = '';

    this.sellerService
      .getSellerById(this.sellerId)
      .subscribe({

        next: (seller: Seller) => {

          this.seller = seller;

          this.cdr.detectChanges();
        },

        error: (error) => {

          console.error(error);

          this.message =
            'Seller not found';

          this.cdr.detectChanges();
        }

      });
  }
}