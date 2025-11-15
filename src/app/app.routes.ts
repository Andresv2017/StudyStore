import { Routes } from '@angular/router';
import { LandingComponent } from './pages/landing/landing.component';
import { CatalogComponent } from './pages/catalog/catalog.component';
import { ProductDetailComponent } from './pages/product-detail/product-detail.component';
import { CartComponent } from './pages/cart/cart.component';
import { CheckoutComponent } from './pages/checkout/checkout.component';
import { UsersComponent } from './pages/users/users.component';

export const appRoutes: Routes = [
  { path: '', component: LandingComponent, title: 'Inicio | Ecommerce' },
  { path: 'catalogo', component: CatalogComponent, title: 'Catálogo' },
  { path: 'producto/:id', component: ProductDetailComponent, title: 'Detalle de producto' },
  { path: 'carrito', component: CartComponent, title: 'Carrito' },
  { path: 'checkout', component: CheckoutComponent, title: 'Checkout' },
  { path: 'usuarios', component: UsersComponent, title: 'Usuarios' },
  { path: '**', redirectTo: '' }
];
