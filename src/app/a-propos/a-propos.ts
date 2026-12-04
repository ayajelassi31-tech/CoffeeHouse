import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-a-propos',
  imports: [CommonModule],
  templateUrl: './a-propos.html'
})
export class APropos {
  valeurs = ['Grains sélectionnés', 'Fruits frais', 'Fait maison', 'Service chaleureux'];
}