import { Component, afterNextRender, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-header',
  imports: [CommonModule, RouterLink],
  templateUrl: './header.html'
})
export class Header {
  auth = inject(AuthService);
  private router = inject(Router);

  open = false;
  profileOpen = false;
  links = [
    { path: '/', fragment: 'home', label: 'Home' },
    { path: '/', fragment: 'best-sellers', label: 'Best-sellers' },
    { path: '/', fragment: 'a-propos', label: 'À propos' },
    { path: '/', fragment: 'contact', label: 'Contact' },
    { path: '/catalogue', fragment: undefined, label: 'Catalogue' },
    { path: '/commander', fragment: undefined, label: 'Commander' }
  ];

  constructor() {
    // Après l'hydratation : récupère la session de l'onglet (évite tout décalage SSR)
    afterNextRender(() => this.auth.restore());
  }

  logout() {
    this.auth.logout();
    this.profileOpen = false;
    this.router.navigate(['/']);
  }
}
