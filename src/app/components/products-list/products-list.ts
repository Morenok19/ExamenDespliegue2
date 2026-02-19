import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product, ProductService } from '../../services/product';
import { ProductCard } from '../product-card/product-card';



@Component({
  selector: 'app-products-list',
  standalone: true,
  imports: [CommonModule, ProductCard],
  templateUrl: './products-list.html',
  styleUrl: './products-list.css',
})
export class ProductsList implements OnInit {

  productos: Product[] = [];

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.productService.productos$.subscribe(
      (datos: Product[]) => {
        this.productos = datos;
        console.log('Productos recibidos:', datos);
      }
    );
  }
}


