import { HttpClient } from '@angular/common/http';
import { Injectable, Signal, computed, inject, signal } from '@angular/core';
import { forkJoin } from 'rxjs';
import { API_ENDPOINTS } from '../config/api.config';
import { Category, Product } from '../models';

interface BackendProduct {
  id: number;
  name: string;
  description: string;
  price: number;
  image?: string;
  imageUrl?: string;
  featured?: boolean;
  tags?: string[];
  category?: Category | number | null;
  categoryId?: number;
  categorySlug?: string;
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly http = inject(HttpClient);
  private readonly categoriesSignal = signal<Category[]>([]);
  private readonly productsSignal = signal<Product[]>([]);
  private readonly loadingSignal = signal<boolean>(false);
  private readonly errorSignal = signal<string | null>(null);

  readonly categories = computed(() => this.categoriesSignal());
  readonly products = computed(() => this.productsSignal());
  readonly featuredProducts: Signal<Product[]> = computed(() => {
    const featured = this.products().filter((product) => product.featured);
    if (featured.length > 0) {
      return featured;
    }
    // Fallback: show the first few products to avoid an empty "Lo más pedido" section
    return this.products().slice(0, 4);
  });
  readonly loading = computed(() => this.loadingSignal());
  readonly error = computed(() => this.errorSignal());

  constructor() {
    this.refreshCatalog();
  }

  refreshCatalog(): void {
    this.loadingSignal.set(true);
    forkJoin({
      categories: this.http.get<Category[]>(API_ENDPOINTS.categories),
      products: this.http.get<BackendProduct[]>(API_ENDPOINTS.products)
    }).subscribe({
      next: ({ categories, products }) => {
        this.categoriesSignal.set(categories);
        this.productsSignal.set(products.map((product) => this.toProduct(product)));
        this.errorSignal.set(null);
        this.loadingSignal.set(false);
      },
      error: (error) => {
        console.error('Catálogo: error al consultar el backend', error);
        this.errorSignal.set('No pudimos cargar los datos del catálogo.');
        this.loadingSignal.set(false);
      }
    });
  }

  getProduct(id: number): Product | undefined {
    return this.products().find((product) => product.id === id);
  }

  getProductsByCategory(categoryId?: number): Product[] {
    if (!categoryId) {
      return this.products();
    }
    const targetCategory = this.categories().find((category) => category.id === categoryId);
    const targetSlug = targetCategory?.slug;
    return this.products().filter((product) => {
      if (product.categoryId != null) {
        return product.categoryId === categoryId;
      }
      if (targetSlug) {
        return product.categorySlug === targetSlug;
      }
      return false;
    });
  }

  private toProduct(product: BackendProduct): Product {
    const rawCategory = product.category;
    const categoryId =
      product.categoryId ??
      (typeof rawCategory === 'number' ? rawCategory : rawCategory?.id ?? null);

    return {
      id: product.id,
      name: product.name,
      description: product.description,
      price: product.price,
      image: product.image ?? product.imageUrl ?? '',
      categoryId,
      categorySlug:
        product.categorySlug ??
        (typeof rawCategory === 'object' && rawCategory ? rawCategory.slug : undefined),
      featured: product.featured ?? false,
      tags: product.tags ?? []
    };
  }
}
