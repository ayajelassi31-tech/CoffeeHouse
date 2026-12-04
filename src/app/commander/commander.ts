import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { AuthService } from '../auth.service';


@Component({
  selector: 'app-commander',
  imports: [CommonModule, FormsModule],
  templateUrl: './commander.html'
})
export class Commander {
  products = [
    { id: 1, nom: 'Espresso', prix: 3.5 },
    { id: 2, nom: 'Cappuccino', prix: 4.5 },
    { id: 3, nom: 'Latte', prix: 7 },
    { id: 4, nom: 'Iced Coffee', prix: 6 },
    { id: 5, nom: 'Strawberry Smoothie', prix: 7 },
    { id: 6, nom: 'Mango Smoothie', prix: 11 },
    { id: 7, nom: 'Green Smoothie', prix: 6 },
    { id: 8, nom: 'Banana Smoothie', prix: 8 }
  ];
  modes = ['retrait', 'livraison'];
  cmd: any = { nom: '', tel: '', produitId: null, quantite: 1, mode: 'retrait', adresse: '' };
  confirmed = false;
  numero = 0;
    constructor(private route: ActivatedRoute, private auth: AuthService) {
    this.auth.restore();
    const u = this.auth.session();
    if (u && u.role === 'client') this.cmd.nom = u.nom;
    this.route.queryParamMap.subscribe(params => {
      const id = params.get('produit');
      if (id) {
        this.cmd.produitId = Number(id);
      }
    });
  }
  get total(): number {
    const p = this.products.find(x => x.id === this.cmd.produitId);
    return p ? p.prix * this.cmd.quantite : 0;
  }

  valider() {
    this.numero = Math.floor(Math.random() * 90000) + 10000;
    const p = this.products.find(x => x.id === this.cmd.produitId);
    this.auth.addOrder({
      numero: this.numero,
      client: this.cmd.nom,
      email: this.auth.session()?.email ?? '',
      tel: this.cmd.tel,
      produit: p ? p.nom : '',
      quantite: this.cmd.quantite,
      mode: this.cmd.mode,
      adresse: this.cmd.mode === 'livraison' ? this.cmd.adresse : '',
      total: this.total,
      date: new Date().toISOString(),
      statut: 'En attente'
    });
    this.confirmed = true;
  }
}