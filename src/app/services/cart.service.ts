import { Injectable, Signal, computed, signal } from '@angular/core';
import { CartItem, Product } from '../models';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly itemsSignal = signal<CartItem[]>([]);

  readonly items: Signal<CartItem[]> = computed(() => this.itemsSignal());
  readonly itemCount = computed(() =>
    this.items().reduce((total, item) => total + item.quantity, 0)
  );
  readonly subtotal = computed(() =>
    this.items().reduce((total, item) => total + item.product.price * item.quantity, 0)
  );

  add(product: Product): void {
    const existing = this.items().find((item) => item.product.id === product.id);
    if (existing) {
      this.updateQuantity(product.id, existing.quantity + 1);
      return;
    }
    this.itemsSignal.update((items) => [...items, { product, quantity: 1 }]);
  }

  updateQuantity(productId: number, quantity: number): void {
    if (quantity <= 0) {
      this.remove(productId);
      return;
    }
    this.itemsSignal.update((items) =>
      items.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  }

  remove(productId: number): void {
    this.itemsSignal.update((items) =>
      items.filter((item) => item.product.id !== productId)
    );
  }

  clear(): void {
    this.itemsSignal.set([]);
  }
}
