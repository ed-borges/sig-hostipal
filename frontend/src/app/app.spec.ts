import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App prototype', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
  });

  it('renders the synthetic-data disclaimer and a demo queue', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    fixture.detectChanges();

    const page = fixture.nativeElement as HTMLElement;
    expect(page.textContent).toContain('Demonstração com dados fictícios.');
    expect(page.textContent).toContain('DEMO-001');
    expect(page.textContent).toContain('Urgência não espera por pagamento');
  });

  it('filters the queue by synthetic record code', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    fixture.detectChanges();

    const page = fixture.nativeElement as HTMLElement;
    const search = page.querySelector<HTMLInputElement>('input[type="search"]');
    expect(search).not.toBeNull();

    search!.value = 'DEMO-003';
    search!.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(page.querySelectorAll('.queue-row')).toHaveLength(1);
    expect(page.querySelector('.queue-row')?.textContent).toContain('DEMO-003');
  });

  it('allows a local simulation of calling a queue record', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    fixture.detectChanges();

    const page = fixture.nativeElement as HTMLElement;
    const callButton = page.querySelector<HTMLButtonElement>(
      'button[aria-label="Chamar DEMO-001"]',
    );
    expect(callButton).not.toBeNull();

    callButton!.click();
    fixture.detectChanges();

    expect(page.querySelector('.toast')?.textContent).toContain(
      'DEMO-001 foi chamado na simulação.',
    );
    expect(page.querySelector('.queue-row')?.textContent).toContain('Em atendimento');
  });

  it('adds only a fictitious code in memory when a demo arrival is selected', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    fixture.detectChanges();

    const page = fixture.nativeElement as HTMLElement;
    page.querySelector<HTMLButtonElement>('.page-heading .button-primary')!.click();
    fixture.detectChanges();
    page.querySelector<HTMLButtonElement>('.arrival-option:nth-child(2)')!.click();
    fixture.detectChanges();

    expect(page.querySelectorAll('.queue-row')).toHaveLength(7);
    expect(page.textContent).toContain('DEMO-007');
    expect(page.textContent).toContain('adicionado apenas a esta demonstração');
  });
});
