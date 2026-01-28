import { Component, inject } from '@angular/core';
import { WishlistService, Product } from './wishlist.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  private wishlistService = inject(WishlistService);

  products = this.wishlistService.allProducts;
  wishlist = this.wishlistService.wishlist;
  total = this.wishlistService.totalPrice;

  isSelected(product: Product): boolean {
    return this.wishlist().some(p => p.id === product.id);
  }

  toggleSelection(product: Product) {
    if (this.isSelected(product)) {
      this.remove(product.id);
    } else {
      this.add(product);
    }
  }

  add(item: Product) {
    this.wishlistService.addToWishlist(item);
  }

  remove(id: number) {
    this.wishlistService.removeItem(id);
  }
}