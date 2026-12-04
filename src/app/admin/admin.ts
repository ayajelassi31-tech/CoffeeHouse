import { Component, inject, signal } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { AuthService, Order, User } from '../auth.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, DatePipe],
  templateUrl: './admin.html'
})
export class Admin {
  auth = inject(AuthService);
  statuts: Order['statut'][] = ['En attente', 'Prête', 'Livrée'];

  users = signal<User[]>(this.auth.users());
  orders = signal<Order[]>(this.auth.orders());

  trackByNumero = (_: number, o: Order) => o.numero;
  trackById = (_: number, u: User) => u.id;

  get revenu(): number {
    return this.orders().reduce((s, o) => s + o.total, 0);
  }

  changeStatut(numero: number, statut: string) {
    this.auth.setOrderStatus(numero, statut as Order['statut']);
    this.orders.set(this.auth.orders());
  }

  deleteOrder(numero: number) {
    if (!confirm(`Supprimer la commande n° ${numero} ?`)) return;
    this.auth.deleteOrder(numero);
    this.orders.set(this.auth.orders());
  }

  deleteUser(u: User) {
    if (!confirm(`Supprimer le client ${u.nom} ?`)) return;
    this.auth.deleteUser(u.id);
    this.users.set(this.auth.users());
  }
}