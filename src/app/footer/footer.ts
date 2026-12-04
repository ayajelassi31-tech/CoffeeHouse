import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  imports: [CommonModule],
  templateUrl: './footer.html'
})
export class Footer {
  horaires = ['Lun–Ven : 8h – 18h', 'Sam : 9h – 17h', 'Dim : fermé'];
}