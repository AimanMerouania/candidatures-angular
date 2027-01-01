import { Injectable, computed, signal } from '@angular/core';
import { Candidature, NouvelleCandidature, STATUTS, Statut } from './candidature';

const CLE = 'candidatures';

/** Garde la liste en mémoire (signal) et la recopie dans le navigateur à chaque changement. */
@Injectable({ providedIn: 'root' })
export class CandidaturesStore {
  private readonly liste = signal<Candidature[]>(lire());

  /** Les plus récentes d'abord. */
  readonly candidatures = computed(() =>
    [...this.liste()].sort((a, b) => b.date.localeCompare(a.date)),
  );

  readonly compteurs = computed(
    () =>
      Object.fromEntries(
        STATUTS.map((statut) => [statut, this.liste().filter((c) => c.statut === statut).length]),
      ) as Record<Statut, number>,
  );

  ajouter(nouvelle: NouvelleCandidature): void {
    this.enregistrer([...this.liste(), { ...nouvelle, id: crypto.randomUUID() }]);
  }

  changerStatut(id: string, statut: Statut): void {
    this.enregistrer(this.liste().map((c) => (c.id === id ? { ...c, statut } : c)));
  }

  supprimer(id: string): void {
    this.enregistrer(this.liste().filter((c) => c.id !== id));
  }

  private enregistrer(liste: Candidature[]): void {
    this.liste.set(liste);
    localStorage.setItem(CLE, JSON.stringify(liste));
  }
}

/** Une sauvegarde illisible ou abîmée ne doit pas empêcher l'application de démarrer. */
function lire(): Candidature[] {
  try {
    const donnees: unknown = JSON.parse(localStorage.getItem(CLE) ?? '[]');
    return Array.isArray(donnees) ? donnees.filter(estValide) : [];
  } catch {
    return [];
  }
}

function estValide(c: unknown): c is Candidature {
  const x = c as Partial<Candidature> | null;
  return (
    !!x &&
    typeof x.id === 'string' &&
    typeof x.entreprise === 'string' &&
    typeof x.poste === 'string' &&
    typeof x.date === 'string' &&
    STATUTS.includes(x.statut as Statut)
  );
}
