import { Component } from '@angular/core';

@Component({
  selector: 'app-my-first-component',
  imports: [],
  templateUrl: './my-first-component.html',
  styleUrl: './my-first-component.css',
})
export class MyFirstComponent {
  prenom = 'Marie';
  nom = 'Dupont';
  age = 28;
  email = 'marie.dupont@email.com';
  score = 95;

  getFullName(): string {
    return this.prenom + ' ' + this.nom;
  }

  getCategorie(): string {
    return this.score >= 80 ? 'Excellent' : 'Bien';
  }
  imageurl = 'https://picsum.photos/200/150?random=1';
  boutonDesactive = false;

  maximum = 10;
  valeur: number = 0;
  minimum: number = -10;
  incrementer(): void {
    if (this.valeur < this.maximum) {
      this.valeur++;
    }
  }

  decrementer(): void {
    if (this.valeur > this.minimum) {
      this.valeur--;
    }
  }

  reinitialiser(): void {
    this.valeur = 0;
  }

  protected onClick() {

  }
}

