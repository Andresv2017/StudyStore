import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CurrencyPipe, NgFor, NgIf } from '@angular/common';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf, NgFor, CurrencyPipe],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css'
})
export class CheckoutComponent {
  private readonly fb = inject(FormBuilder);
  private readonly cartService = inject(CartService);

  readonly items = this.cartService.items;
  readonly subtotal = this.cartService.subtotal;
  readonly shipping = computed(() => (this.subtotal() > 0 ? 89 : 0));
  readonly total = computed(() => this.subtotal() + this.shipping());
  readonly confirmation = signal<{ name: string; address: string } | null>(null);

  readonly checkoutForm = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    address: ['', [Validators.required, Validators.minLength(6)]],
    city: ['', Validators.required],
    postalCode: ['', [Validators.required, Validators.pattern(/^[0-9]{5}$/)]],
    notes: ['']
  });

  submit(): void {
    if (this.checkoutForm.invalid || !this.items().length) {
      this.checkoutForm.markAllAsTouched();
      return;
    }
    const { fullName, address } = this.checkoutForm.getRawValue();
    this.confirmation.set({ name: fullName, address });
    this.cartService.clear();
    this.checkoutForm.reset();
  }
}
