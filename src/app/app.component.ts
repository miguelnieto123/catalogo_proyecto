import { Component } from '@angular/core';
import { Product } from './models/product';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent {

  products: Product[] = [];

  addProduct(product: Product): void {
    this.products.push(product);
  }

  removeProduct(id: number): void {
    this.products = this.products.filter(p => p.id !== id);
  }
}
