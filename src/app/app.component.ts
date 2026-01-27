import { Component, inject } from '@angular/core';
import { WishlistService, Product } from './wishlist.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [], // No necesitamos CommonModule gracias al nuevo Control Flow
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  private wishlistService = inject(WishlistService);

  products = this.wishlistService.allProducts;
  wishlist = this.wishlistService.wishlist;
  total = this.wishlistService.totalPrice;

  add(item: Product) {
    this.wishlistService.addToWishlist(item);
  }

  remove(id: number) {
    this.wishlistService.removeItem(id);
  }
}