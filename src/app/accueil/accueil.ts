import { Component } from '@angular/core';

@Component({
  selector: 'app-accueil',
  imports: [],
  templateUrl: './accueil.html',
  styleUrl: './accueil.css',
})
export class Accueil {
  titre = 'Bienvenue sur mon site Angular';
    description = 'Ceci est mon premier site web créé avec Angular';
    
    afficherMessage() {
      alert('Bonjour depuis Angular !');
    }
}
