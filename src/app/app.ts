import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product, ProductService, } from './services/product';
import { ProductsList } from './components/products-list/products-list';
import { ProductForm } from './components/product-form/product-form';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ProductsList, ProductForm],
  templateUrl: './app.html'
})
export class AppComponent {

  constructor(private productService: ProductService) {
    this.productService.cargarProductos();
  }

  onProductoCreado(producto: any) {
    this.productService.agregarProducto(producto);
  }
}