import { Component } from '@angular/core';
import { Pizzalista } from '../pizzalista/pizzalista';
import { CartComponent } from '../cart.component/cart.component';
import { FilterComponent } from '../../shared/filter.component/filter.component';

@Component({
  imports: [Pizzalista, CartComponent,FilterComponent],
  selector: 'app-home.component',
  styleUrl: './home.component.scss',
  templateUrl: './home.component.html',
})
export class HomeComponent {}
