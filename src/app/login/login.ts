import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../auth.service';
import { CommonModule } from '@angular/common';

type AccessMode = 'choose' | 'admin' | 'client-login' | 'client-signup';

@Component({
  selector: 'app-login',
  imports: [FormsModule,CommonModule],
  templateUrl: './login.html'
})
export class Login {
  private auth = inject(AuthService);
  private router = inject(Router);
  mode = signal<AccessMode>('choose');
  error = signal('');
  loading = signal(false);
  data = { nom: '', email: '', password: '', confirm: '' };

  constructor() {
    const route = inject(ActivatedRoute);
    route.queryParamMap.subscribe(p => {
      const requested = p.get('mode');
      if (requested === 'signup') this.mode.set('client-signup');
      else if (requested === 'login') this.mode.set('client-login');
    });
  }

  setMode(mode: AccessMode) {
    this.mode.set(mode);
    this.error.set('');
    this.data.password = '';
    this.data.confirm = '';
  }

  async submit(f: NgForm) {
    if (f.invalid) return;
    this.error.set('');
    const mode = this.mode();
    if (mode === 'client-signup' && this.data.password !== this.data.confirm) {
      this.error.set('Les mots de passe ne correspondent pas.');
      return;
    }
    this.loading.set(true);
    let err: string | null;
    if (mode === 'admin') err = await this.auth.loginAdmin(this.data.password);
    else if (mode === 'client-signup') err = await this.auth.register(this.data.nom, this.data.email, this.data.password);
    else err = await this.auth.login(this.data.email, this.data.password);
    this.loading.set(false);
    if (err) { this.error.set(err); return; }
    this.router.navigate([this.auth.isAdmin() ? '/admin' : '/']);
  }
}
