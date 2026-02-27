import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Product } from '../../models/product';

@Component({
  selector: 'app-product-list',
  templateUrl: '../list/list.component.html'
})
export class ProductListComponent {

  @Input() products: Product[] = [];
  @Output() productDeleted: EventEmitter<number> = new EventEmitter<number>();

  deleteProduct(id: number): void {
    this.productDeleted.emit(id);
  }
}
