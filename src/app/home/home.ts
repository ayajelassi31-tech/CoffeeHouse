import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { APropos } from '../a-propos/a-propos';
import { Contact } from '../contact/contact';

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterLink, APropos, Contact],
  templateUrl: './home.html'
})
export class Home {
  bestSellers = [
    { nom: 'Cappuccino', prix: 4.5, image: 'cappuccino.webp', description: 'Espresso, lait chaud et mousse onctueuse.' },
    { nom: 'Strawberry Smoothie', prix: 7.5, image: 'Strawberry-Smoothie.jpg', description: 'Fraises fraîches, yaourt et miel.' },
    { nom: 'Iced Coffee', prix: 6, image: 'iced-coffee.jpg', description: 'Café glacé légèrement sucré.' }
  ];
}