import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { NgFor, NgIf } from '@angular/common';
import { CartService } from './services/cart.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, NgFor, NgIf],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private readonly cartService = inject(CartService);

  protected readonly title = signal('Ecommerce Study Store');
  protected readonly cartCount = this.cartService.itemCount;
  protected readonly navLinks = [
    { path: '/', label: 'Inicio' },
    { path: '/catalogo', label: 'Catálogo' },
    { path: '/checkout', label: 'Checkout' },
    { path: '/usuarios', label: 'Usuarios' }
  ];
}
