export const STATUTS = ['Envoyée', 'Entretien', 'Offre', 'Refus'] as const;

export type Statut = (typeof STATUTS)[number];

export interface Candidature {
  id: string;
  entreprise: string;
  poste: string;
  /** Date d'envoi au format AAAA-MM-JJ. */
  date: string;
  statut: Statut;
}

export type NouvelleCandidature = Omit<Candidature, 'id'>;
