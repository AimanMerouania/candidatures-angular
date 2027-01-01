import { TestBed } from '@angular/core/testing';
import { CandidaturesStore } from './candidatures.store';

const exemple = { entreprise: 'Entreprise A', poste: 'Développeur', date: '2027-01-05', statut: 'Envoyée' as const };

describe('CandidaturesStore', () => {
  beforeEach(() => localStorage.clear());

  const store = () => TestBed.inject(CandidaturesStore);

  it('classe les candidatures de la plus récente à la plus ancienne', () => {
    const s = store();
    s.ajouter(exemple);
    s.ajouter({ ...exemple, entreprise: 'Entreprise B', date: '2027-02-01' });
    expect(s.candidatures().map((c) => c.entreprise)).toEqual(['Entreprise B', 'Entreprise A']);
  });

  it('met à jour les compteurs quand un statut change', () => {
    const s = store();
    s.ajouter(exemple);
    s.changerStatut(s.candidatures()[0].id, 'Entretien');
    expect(s.compteurs()).toEqual({ Envoyée: 0, Entretien: 1, Offre: 0, Refus: 0 });
  });

  it('retrouve les candidatures après un rechargement de la page', () => {
    store().ajouter(exemple);
    TestBed.resetTestingModule();
    expect(store().candidatures().length).toBe(1);
  });

  it('supprime une candidature', () => {
    const s = store();
    s.ajouter(exemple);
    s.supprimer(s.candidatures()[0].id);
    expect(s.candidatures()).toEqual([]);
  });

  it('démarre avec une liste vide si la sauvegarde est abîmée', () => {
    localStorage.setItem('candidatures', 'pas du JSON');
    expect(store().candidatures()).toEqual([]);
  });

  it('ignore les lignes incomplètes de la sauvegarde', () => {
    localStorage.setItem('candidatures', JSON.stringify([null, { id: '1' }]));
    expect(store().candidatures()).toEqual([]);
  });
});
