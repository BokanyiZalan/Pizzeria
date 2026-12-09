import { Component } from '@angular/core';
import { HeroComponent } from '../hero.component/hero.component';
import { NavbarComponent } from '../navbar.component/navbar.component';

@Component({
  imports: [NavbarComponent, HeroComponent],
  selector: 'app-header',
  styleUrl: './header.component.scss',
  templateUrl: './header.component.html',
})
export class HeaderComponent {}
