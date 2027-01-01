import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { STATUTS, Statut } from './candidature';
import { CandidaturesStore } from './candidatures.store';

/** Au moins un caractère qui n'est pas un espace. */
const NON_VIDE = [Validators.required, Validators.pattern(/\S/)];

@Component({
  selector: 'app-candidature-form',
  imports: [ReactiveFormsModule],
  templateUrl: './candidature-form.html',
})
export class CandidatureForm {
  private readonly store = inject(CandidaturesStore);
  private readonly fb = inject(NonNullableFormBuilder);

  protected readonly statuts = STATUTS;
  protected readonly form = this.fb.group({
    entreprise: ['', NON_VIDE],
    poste: ['', NON_VIDE],
    date: [aujourdhui(), Validators.required],
    statut: ['Envoyée' as Statut],
  });

  protected erreur(champ: 'entreprise' | 'poste' | 'date'): boolean {
    const c = this.form.controls[champ];
    return c.invalid && c.touched;
  }

  protected envoyer(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { entreprise, poste, date, statut } = this.form.getRawValue();
    this.store.ajouter({ entreprise: entreprise.trim(), poste: poste.trim(), date, statut });
    this.form.reset();
  }
}

/** Date locale au format AAAA-MM-JJ (toISOString donnerait la date UTC). */
function aujourdhui(): string {
  return new Date().toLocaleDateString('sv-SE');
}
