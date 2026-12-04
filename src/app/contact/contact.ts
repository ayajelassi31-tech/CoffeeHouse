import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html'
})
export class Contact {
  sujets = ['Question', 'Réclamation', 'Partenariat'];
  data = { nom: '', email: '', sujet: '', message: '' };
  sent = false;

  envoyer(f: NgForm) {
    this.sent = true;
    f.resetForm({ sujet: '' });
  }
}