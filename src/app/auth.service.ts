import { Injectable, PLATFORM_ID, inject, signal, computed } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type Role = 'client' | 'admin';

export interface User {
  id: number;
  nom: string;
  email: string;
  passwordHash: string;
  date: string;
}

export interface Session {
  nom: string;
  email: string;
  role: Role;
}

export interface Order {
  numero: number;
  client: string;
  email: string;
  tel: string;
  produit: string;
  quantite: number;
  mode: string;
  adresse: string;
  total: number;
  date: string;
  statut: 'En attente' | 'Prête' | 'Livrée';
}

// Compte administrateur (démo front-end uniquement : à remplacer par un vrai backend en production)
const ADMIN = { nom: 'Admin', email: 'admin@coffeehouse.tn', password: 'admin' };

const K_USERS = 'ch_users';
const K_ORDERS = 'ch_orders';
const K_SESSION = 'ch_session';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private _session = signal<Session | null>(null);

  readonly session = this._session.asReadonly();
  readonly isLoggedIn = computed(() => this._session() !== null);
  readonly isAdmin = computed(() => this._session()?.role === 'admin');

  /** Restaure la session de l'onglet courant (sessionStorage) : un nouvel onglet = visiteur. */
  restore(): void {
    if (!this.isBrowser || this._session()) return;
    try {
      const raw = sessionStorage.getItem(K_SESSION);
      if (raw) this._session.set(JSON.parse(raw));
    } catch {}
  }

  async loginAdmin(password: string): Promise<string | null> {
    if (password !== ADMIN.password) return 'Mot de passe incorrect.';
    this.setSession({ nom: ADMIN.nom, email: ADMIN.email, role: 'admin' });
    return null;
  }

  async login(email: string, password: string): Promise<string | null> {
    email = email.trim().toLowerCase();

    if (email === ADMIN.email) return 'Utilisez l’accès Admin.';

    const user = this.users().find(u => u.email === email);
    if (!user) return 'Aucun compte avec cet email.';
    if (user.passwordHash !== (await this.hash(password))) return 'Mot de passe incorrect.';
    this.setSession({ nom: user.nom, email: user.email, role: 'client' });
    return null;
  }

  async register(nom: string, email: string, password: string): Promise<string | null> {
    email = email.trim().toLowerCase();
    if (email === ADMIN.email || this.users().some(u => u.email === email)) {
      return 'Cet email est déjà utilisé.';
    }
    const users = this.users();
    users.push({
      id: Date.now(),
      nom: nom.trim(),
      email,
      passwordHash: await this.hash(password),
      date: new Date().toISOString()
    });
    this.write(K_USERS, users);
    this.setSession({ nom: nom.trim(), email, role: 'client' });
    return null;
  }

  logout(): void {
    this._session.set(null);
    if (this.isBrowser) sessionStorage.removeItem(K_SESSION);
  }

  // ---- Données utilisées par la page administrateur ----
  users(): User[] {
    return this.read<User>(K_USERS);
  }

  deleteUser(id: number): void {
    this.write(K_USERS, this.users().filter(u => u.id !== id));
  }

  orders(): Order[] {
    return this.read<Order>(K_ORDERS);
  }

  addOrder(o: Order): void {
    const list = this.orders();
    list.unshift(o);
    this.write(K_ORDERS, list);
  }

  setOrderStatus(numero: number, statut: Order['statut']): void {
    this.write(K_ORDERS, this.orders().map(o => (o.numero === numero ? { ...o, statut } : o)));
  }

  deleteOrder(numero: number): void {
    this.write(K_ORDERS, this.orders().filter(o => o.numero !== numero));
  }

  // ---- utilitaires ----
  private setSession(s: Session) {
    this._session.set(s);
    if (this.isBrowser) sessionStorage.setItem(K_SESSION, JSON.stringify(s));
  }

  private read<T>(key: string): T[] {
    if (!this.isBrowser) return [];
    try {
      return JSON.parse(localStorage.getItem(key) || '[]');
    } catch {
      return [];
    }
  }

  private write(key: string, value: unknown) {
    if (this.isBrowser) localStorage.setItem(key, JSON.stringify(value));
  }

  private async hash(s: string): Promise<string> {
    if (!globalThis.crypto?.subtle) return btoa(unescape(encodeURIComponent(s)));
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
  }
}
