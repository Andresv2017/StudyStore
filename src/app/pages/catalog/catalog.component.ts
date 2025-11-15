import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe, NgFor, NgIf } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [NgFor, NgIf, CurrencyPipe, RouterLink],
  templateUrl: './catalog.component.html',
  styleUrl: './catalog.component.css'
})
export class CatalogComponent {
  private readonly productService = inject(ProductService);
  private readonly route = inject(ActivatedRoute);
  readonly selectedCategory = signal<string | undefined>(undefined);

  readonly categories = computed(() => this.productService.categories());
  readonly products = computed(() =>
    this.productService.getProductsByCategory(this.selectedCategory())
  );

  constructor() {
    const initialCategory = this.route.snapshot.queryParamMap.get('categoria');
    if (initialCategory) {
      this.selectedCategory.set(initialCategory);
    }
  }

  trackById(_: number, product: Product): number {
    return product.id;
  }

  filterByCategory(categoryId?: string): void {
    this.selectedCategory.set(categoryId);
  }
}
