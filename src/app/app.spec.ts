import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(() => localStorage.clear());

  async function afficher() {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    const cliquer = async (texte: string) => {
      [...page.querySelectorAll('button')].find((b) => b.textContent!.includes(texte))!.click();
      await fixture.whenStable();
    };
    const lignes = () => [...page.querySelectorAll('li:not(.vide) strong')].map((e) => e.textContent);
    return { page, cliquer, lignes };
  }

  it('charge les exemples quand la liste est vide', async () => {
    const { cliquer, lignes } = await afficher();
    await cliquer('Charger des exemples');
    expect(lignes().length).toBe(3);
  });

  it('filtre la liste par statut', async () => {
    const { cliquer, lignes } = await afficher();
    await cliquer('Charger des exemples');
    await cliquer('Entretien');
    expect(lignes()).toEqual(['Entreprise B (exemple)']);
  });

  it("garde la candidature si l'on annule la suppression", async () => {
    const { cliquer, lignes } = await afficher();
    await cliquer('Charger des exemples');
    vi.spyOn(window, 'confirm').mockReturnValueOnce(false).mockReturnValueOnce(true);
    await cliquer('Supprimer');
    expect(lignes().length).toBe(3);
    await cliquer('Supprimer');
    expect(lignes().length).toBe(2);
  });
});
