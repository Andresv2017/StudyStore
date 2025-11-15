import { Component, computed, inject } from '@angular/core';
import { CurrencyPipe, NgFor, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [NgFor, NgIf, CurrencyPipe, RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent {
  private readonly cartService = inject(CartService);

  readonly items = this.cartService.items;
  readonly subtotal = this.cartService.subtotal;
  readonly itemCount = this.cartService.itemCount;
  readonly shipping = computed(() => (this.subtotal() > 0 ? 89 : 0));
  readonly total = computed(() => this.subtotal() + this.shipping());

  decrease(id: number, qty: number): void {
    this.cartService.updateQuantity(id, qty - 1);
  }

  increase(id: number, qty: number): void {
    this.cartService.updateQuantity(id, qty + 1);
  }

  remove(id: number): void {
    this.cartService.remove(id);
  }

  clear(): void {
    this.cartService.clear();
  }
}
