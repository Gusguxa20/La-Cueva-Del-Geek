import { Injectable, signal, computed } from '@angular/core';

// EL MODELO (M)
export interface Product {
  id: number;
  name: string;
  price: number;
  emoji: string;
}

@Injectable({
  providedIn: 'root'
})
export class WishlistService {
  // Catálogo (Signal de solo lectura para el componente)
  private products = signal<Product[]>([
    { id: 1, name: 'RTX 5090', price: 1999, emoji: '🎮' },
    { id: 2, name: 'Monitor OLED', price: 899, emoji: '🖥️' },
    { id: 3, name: 'Teclado Custom', price: 150, emoji: '⌨️' },
    { id: 4, name: 'Silla Pro', price: 1200, emoji: '🪑' },
    { id: 5, name: 'Mouse Viper', price: 80, emoji: '🖱️' },
    { id: 6, name: 'Stream Deck', price: 140, emoji: '📱' }
  ]);

  // Estado de la lista (Signal privada)
  private selectedItems = signal<Product[]>([]);

  // Exposición de señales
  public allProducts = this.products.asReadonly();
  public wishlist = this.selectedItems.asReadonly();

  // EL RETO: Signal Computada (Calcula el total automáticamente)
  public totalPrice = computed(() => 
    this.selectedItems().reduce((acc, item) => acc + item.price, 0)
  );

  addToWishlist(product: Product) {
    this.selectedItems.update(prev => [...prev, product]);
  }

  removeItem(id: number) {
    this.selectedItems.update(prev => prev.filter(p => p.id !== id));
  }
}