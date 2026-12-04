import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {  RouterLink } from '@angular/router';

@Component({
  selector: 'app-catalogue',
  imports: [RouterLink, CommonModule,],
  templateUrl: './catalogue.html'
})
export class Catalogue {
  products = [
    {id:1 , nom: 'Espresso', categorie: 'cafe', prix: 3.5, image: 'espresso.webp', description: 'Café court et intense.' },
    {id:2, nom: 'Cappuccino', categorie: 'cafe', prix: 4.5, image: 'cappuccino.webp', description: 'Espresso, lait chaud et mousse.' },
    {id:3, nom: 'Latte', categorie: 'cafe', prix: 7, image: 'latte.webp', description: 'Café doux et lait onctueux.' },
    {id:4, nom: 'Iced Coffee', categorie: 'glace', prix: 6, image: 'iced-coffee.jpg', description: 'Café glacé légèrement sucré.' },
    {id:5, nom: 'Strawberry Smoothie', categorie: 'smoothie', prix: 7, image: 'Strawberry-Smoothie.jpg', description: 'Fraises, yaourt et miel.' },
    {id:6, nom: 'Mango Smoothie', categorie: 'smoothie', prix: 11, image: 'mango-smoothie.webp', description: 'Mangue mûre et jus d\'orange.' },
    {id:7, nom: 'Green Smoothie', categorie: 'smoothie', prix: 6, image: 'green-smoothie.webp', description: 'Épinards, pomme verte et citron.' },
    {id:8 , nom: 'Banana Smoothie', categorie: 'smoothie', prix: 8, image: 'Banana-Smoothie.webp', description: 'Banane, lait et cannelle.' }
  ];
}
