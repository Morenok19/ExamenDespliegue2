import { Component, input, Input } from '@angular/core';
import { Product, ProductService } from '../../services/product';
import { CurrencyPipe } from '@angular/common';


@Component({
  selector: 'app-product-card',
  imports: [CurrencyPipe],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {

  constructor(private productService: ProductService) {}

  @Input() product !: Product;

  eliminar() {
  this.productService.eliminarProducto(this.product._id);
}

}
