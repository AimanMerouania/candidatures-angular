import { TestBed } from '@angular/core/testing';
import { CandidatureForm } from './candidature-form';
import { CandidaturesStore } from './candidatures.store';

describe('CandidatureForm', () => {
  beforeEach(() => localStorage.clear());

  async function afficher() {
    const fixture = TestBed.createComponent(CandidatureForm);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    const saisir = (champ: string, valeur: string) => {
      const input = page.querySelector<HTMLInputElement>(`[formControlName=${champ}]`)!;
      input.value = valeur;
      input.dispatchEvent(new Event('input'));
    };
    const envoyer = async () => {
      page.querySelector('button')!.click();
      await fixture.whenStable();
    };
    return { page, saisir, envoyer, store: TestBed.inject(CandidaturesStore) };
  }

  it("n'ajoute rien et explique l'erreur si les champs sont vides", async () => {
    const { page, saisir, envoyer, store } = await afficher();
    saisir('entreprise', '   ');
    await envoyer();
    expect(store.candidatures()).toEqual([]);
    expect(page.textContent).toContain("Indiquez l'entreprise.");
    expect(page.textContent).toContain('Indiquez le poste.');
  });

  it('ajoute la candidature sans les espaces autour, puis vide le formulaire', async () => {
    const { page, saisir, envoyer, store } = await afficher();
    saisir('entreprise', '  Entreprise A ');
    saisir('poste', 'Développeur');
    await envoyer();
    expect(store.candidatures()[0].entreprise).toBe('Entreprise A');
    expect(page.querySelector<HTMLInputElement>('[formControlName=entreprise]')!.value).toBe('');
  });
});
