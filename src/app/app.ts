import { Component, computed, inject, signal } from '@angular/core';
import { CandidatureForm } from './candidature-form';
import { Candidature, STATUTS, Statut } from './candidature';
import { CandidaturesStore } from './candidatures.store';

type Filtre = Statut | 'Toutes';

@Component({
  selector: 'app-root',
  imports: [CandidatureForm],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly store = inject(CandidaturesStore);
  protected readonly statuts = STATUTS;
  protected readonly filtres: Filtre[] = ['Toutes', ...STATUTS];

  protected readonly filtre = signal<Filtre>('Toutes');
  protected readonly visibles = computed(() => {
    const filtre = this.filtre();
    const toutes = this.store.candidatures();
    return filtre === 'Toutes' ? toutes : toutes.filter((c) => c.statut === filtre);
  });

  protected nombre(filtre: Filtre): number {
    return filtre === 'Toutes' ? this.store.candidatures().length : this.store.compteurs()[filtre];
  }

  protected changer(candidature: Candidature, statut: string): void {
    this.store.changerStatut(candidature.id, statut as Statut);
  }

  protected supprimer(candidature: Candidature): void {
    if (confirm(`Supprimer la candidature chez ${candidature.entreprise} ?`)) {
      this.store.supprimer(candidature.id);
    }
  }

  protected chargerExemples(): void {
    this.store.ajouter({ entreprise: 'Entreprise A (exemple)', poste: 'Développeur Java', date: '2027-01-04', statut: 'Envoyée' });
    this.store.ajouter({ entreprise: 'Entreprise B (exemple)', poste: 'Développeur Angular', date: '2027-01-02', statut: 'Entretien' });
    this.store.ajouter({ entreprise: 'Entreprise C (exemple)', poste: 'Développeur full stack', date: '2026-12-15', statut: 'Refus' });
  }
}
