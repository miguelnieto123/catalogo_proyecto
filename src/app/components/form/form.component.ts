import { Component, EventEmitter, Output } from '@angular/core';
import { Product } from '../../models/product';

@Component({
  selector: 'app-product-form',
  templateUrl: '../form/form.component.html'
})
export class ProductFormComponent {

  name: string = '';
  price: number = 0;

  @Output() productCreated: EventEmitter<Product> = new EventEmitter<Product>();

  addProduct(): void {

    if (this.name.trim() === '' || this.price <= 0) {
      return;
    }

    const newProduct: Product = {
      id: Date.now(),
      name: this.name.trim(),
      price: this.price
    };

    this.productCreated.emit(newProduct);

    
    this.name = '';
    this.price = 0;
  }
}
