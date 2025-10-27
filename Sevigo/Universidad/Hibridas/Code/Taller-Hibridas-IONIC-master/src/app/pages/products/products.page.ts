import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import {
  IonContent, IonHeader, IonTitle, IonToolbar, IonItemDivider, 
  IonList, IonButton, IonLabel, IonItem, IonThumbnail, IonBadge 
} from '@ionic/angular/standalone';
import { HeaderComponent } from "src/app/shared/components/header/header.component";

// 🔑 CORRECTION 1: We must import the 'Product' interface. 
// Assuming it's defined in the same file as ProductService or an adjacent file.
import { ProductService, Product } from 'src/app/shared/services/product'; 

// 🔑 CORRECTION 2: Renaming the injected dependency variable to match the property in loadProducts
// The original code used 'private productsService' but called 'this.productService.getAll()'.
// I'll assume 'productService' is the intended name for consistency.


@Component({
  selector: 'app-products',
  templateUrl: './products.page.html',
  styleUrls: ['./products.page.scss'],
  standalone: true,
  imports: [
    IonLabel, IonButton, IonList, IonItemDivider, IonContent, IonHeader, 
    IonTitle, IonToolbar, CommonModule, FormsModule, HeaderComponent, RouterLink,
    IonItem, IonThumbnail, IonBadge 
  ]
})
export class ProductsPage implements OnInit {

  // 1. Injected Dependency (Renamed to match the variable used in loadProducts)
  //private productService = inject(ProductService);

  // 2. Data Properties
  // This now works because 'Product' is imported.
  products: Product[] = []; 
  
  userData: any = JSON.parse(localStorage.getItem("user") || '{}');

  constructor(private router: Router, private productService: ProductService) { 

  }

  async ngOnInit() {
    await this.loadProducts();
  }
    
  /**
   * Fetches the list of products from the service.
   */
  async loadProducts() {
    this.products = await this.productService.getProducts();
  }
  
  /**
   * Navigates the user to the login page.
   */
  logout() { 
    // Optional: Clear user session/storage before navigating
    // localStorage.removeItem("user"); 
    this.router.navigate(['/login']); 
  }
}