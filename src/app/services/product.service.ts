import { Injectable, Signal, computed, signal } from '@angular/core';
import { Category, Product } from '../models';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly categoriesSignal = signal<Category[]>([
    { id: 'tech', name: 'Tecnología', description: 'Gadgets y accesorios' },
    { id: 'study', name: 'Estudio', description: 'Material para clases' },
    { id: 'lifestyle', name: 'Lifestyle', description: 'Decoración y hobbies' },
    { id: 'wearables', name: 'Wearables', description: 'Moda y usables' }
  ]);

  private readonly productsSignal = signal<Product[]>([
    {
      id: 1,
      name: 'Auriculares Focus Lite',
      description: 'Bluetooth, cancelación pasiva de ruido, batería de 16h ideal para estudiar en bibliotecas.',
      price: 48,
      image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=800&q=60',
      categoryId: 'tech',
      featured: true,
      tags: ['Nuevo', 'Popular']
    },
    {
      id: 2,
      name: 'Laptop NoteAir 14"',
      description: 'Ultraliviana con batería de 10h y teclado retroiluminado para trabajos universitarios.',
      price: 920,
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=60',
      categoryId: 'tech',
      featured: true,
      tags: ['Top ventas']
    },
    {
      id: 3,
      name: 'Cuaderno Reutilizable',
      description: 'Digitaliza tus apuntes. Incluye pluma borrable y app para escanear.',
      price: 32,
      image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=60',
      categoryId: 'study'
    },
    {
      id: 4,
      name: 'Silla ErgoFit',
      description: 'Silla ergonómica compacta. Ideal para departamentos pequeños.',
      price: 180,
      image: 'https://images.unsplash.com/photo-1616628188502-414b553f3604?auto=format&fit=crop&w=800&q=60',
      categoryId: 'lifestyle',
      featured: true
    },
    {
      id: 5,
      name: 'Smartwatch Pulse Mini',
      description: 'Controla hábitos de sueño, recordatorios y ritmo cardiaco.',
      price: 110,
      image: 'https://images.unsplash.com/photo-1473654729523-203e25dfda10?auto=format&fit=crop&w=800&q=60',
      categoryId: 'wearables'
    },
    {
      id: 6,
      name: 'Lámpara StudyGlow',
      description: 'Luz cálida con puertos USB y temporizador para sesiones Pomodoro.',
      price: 45,
      image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=800&q=60',
      categoryId: 'study'
    }
  ]);

  readonly categories = computed(() => this.categoriesSignal());
  readonly products = computed(() => this.productsSignal());
  readonly featuredProducts: Signal<Product[]> = computed(() =>
    this.products().filter((product) => product.featured)
  );

  getProduct(id: number): Product | undefined {
    return this.products().find((product) => product.id === id);
  }

  getProductsByCategory(categoryId?: string): Product[] {
    if (!categoryId) {
      return this.products();
    }
    return this.products().filter((product) => product.categoryId === categoryId);
  }
}
