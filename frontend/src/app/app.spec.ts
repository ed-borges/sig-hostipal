import { TestBed } from '@angular/core/testing';
import axe from 'axe-core';
import { App } from './app';
import { vi } from 'vitest';

describe('App prototype', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
  });

  afterEach(() => vi.restoreAllMocks());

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

  it('filters synthetic patient records by demo code', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    fixture.detectChanges();

    const page = fixture.nativeElement as HTMLElement;
    page.querySelector<HTMLButtonElement>('button[aria-label="Pacientes"]')!.click();
    fixture.detectChanges();

    const search = page.querySelector<HTMLInputElement>('.patient-search input');
    expect(search).not.toBeNull();
    search!.value = 'DEMO-P-003';
    search!.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(page.querySelectorAll('.patient-row')).toHaveLength(1);
    expect(page.querySelector('.patient-row')?.textContent).toContain('DEMO-P-003');
  });

  it('shows empty-search feedback and clears stale search after synthetic creation', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    fixture.detectChanges();

    const page = fixture.nativeElement as HTMLElement;
    page.querySelector<HTMLButtonElement>('button[aria-label="Pacientes"]')!.click();
    fixture.detectChanges();

    const search = page.querySelector<HTMLInputElement>('.patient-search input')!;
    search.value = 'NO-SUCH-DEMO-CODE';
    search.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(page.querySelectorAll('.patient-row')).toHaveLength(0);
    expect(page.querySelector('.patient-empty-state')?.textContent).toContain(
      'Nenhum código encontrado',
    );

    search.value = 'DEMO-P-001';
    search.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(page.querySelectorAll('.patient-row')).toHaveLength(1);

    page.querySelector<HTMLButtonElement>('.patient-page-heading .button-primary')!.click();
    fixture.detectChanges();
    page.querySelector<HTMLButtonElement>('.dialog-actions .button-primary')!.click();
    fixture.detectChanges();

    expect(page.querySelector<HTMLInputElement>('.patient-search input')?.value).toBe('');
    expect(page.querySelectorAll('.patient-row')).toHaveLength(4);
    expect(page.querySelector('.patient-row:last-child')?.textContent).toContain('DEMO-P-004');
  });

  it('creates a provisional synthetic record in memory without requiring a civil document', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    fixture.detectChanges();

    const page = fixture.nativeElement as HTMLElement;
    page.querySelector<HTMLButtonElement>('button[aria-label="Pacientes"]')!.click();
    fixture.detectChanges();
    expect(page.querySelector('#page-title')?.closest('section')?.hasAttribute('hidden')).toBe(
      true,
    );
    page.querySelector<HTMLButtonElement>('.patient-page-heading .button-primary')!.click();
    fixture.detectChanges();
    page.querySelector<HTMLButtonElement>('.dialog-actions .button-primary')!.click();
    fixture.detectChanges();

    expect(page.querySelectorAll('.patient-row')).toHaveLength(4);
    expect(page.textContent).toContain('DEMO-P-004');
    expect(page.textContent).toContain('Documento não apresentado');
    expect(page.textContent).toContain('Provisório');

    const reloadedFixture = TestBed.createComponent(App);
    await reloadedFixture.whenStable();
    reloadedFixture.detectChanges();
    const reloadedPage = reloadedFixture.nativeElement as HTMLElement;
    reloadedPage.querySelector<HTMLButtonElement>('button[aria-label="Pacientes"]')!.click();
    reloadedFixture.detectChanges();
    expect(reloadedPage.querySelectorAll('.patient-row')).toHaveLength(3);
  });

  it('offers synthetic document states without collecting civil identifiers', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    fixture.detectChanges();

    const page = fixture.nativeElement as HTMLElement;
    page.querySelector<HTMLButtonElement>('button[aria-label="Pacientes"]')!.click();
    fixture.detectChanges();
    page.querySelector<HTMLButtonElement>('.patient-page-heading .button-primary')!.click();
    fixture.detectChanges();

    const dialog = page.querySelector<HTMLElement>('.patient-dialog');
    expect(dialog?.textContent).toContain('BI fictício');
    expect(dialog?.textContent).toContain('Passaporte fictício');
    expect(dialog?.querySelectorAll('input, textarea, select')).toHaveLength(0);

    const passportOption = dialog?.querySelector<HTMLButtonElement>(
      '.document-choice:nth-child(4)',
    );
    passportOption?.click();
    fixture.detectChanges();
    expect(passportOption?.getAttribute('aria-pressed')).toBe('true');

    dialog?.querySelector<HTMLButtonElement>('.dialog-actions .button-primary')?.click();
    fixture.detectChanges();
    expect(page.querySelector('.patient-row:last-child')?.textContent).toContain(
      'Passaporte fictício',
    );
    expect(page.querySelector('.patient-row:last-child')?.textContent).toContain(
      'Cadastro sintético',
    );
  });

  it('opens the synthetic triage capture without protocol classification', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    fixture.detectChanges();

    const page = fixture.nativeElement as HTMLElement;
    page.querySelector<HTMLButtonElement>('button[aria-label="Triagem"]')!.click();
    fixture.detectChanges();

    expect(page.textContent).toContain('Sandbox com dados fictícios');
    expect(page.textContent).toContain('Referência do protocolo não carregada');
    expect(page.textContent).toContain('Não classifica prioridade nem recomenda condutas');
    expect(page.querySelectorAll('.triage-visit-row')).toHaveLength(5);
    expect(page.textContent).not.toContain('Prioridade crítica');
  });

  it('stores synthetic observations in memory and appends reassessments', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    fixture.detectChanges();

    const page = fixture.nativeElement as HTMLElement;
    page.querySelector<HTMLButtonElement>('button[aria-label="Triagem"]')!.click();
    fixture.detectChanges();

    const openCapture = () =>
      page
        .querySelector<HTMLButtonElement>(
          'button[aria-label="Adicionar observação fictícia para DEMO-001"]',
        )!
        .click();
    const fillCapture = (reasonText: string, prefix: string) => {
      const dialog = page.querySelector<HTMLElement>('.triage-dialog')!;
      const reason = dialog.querySelector<HTMLTextAreaElement>('textarea')!;
      reason.value = reasonText;
      reason.dispatchEvent(new Event('input', { bubbles: true }));
      const [label, value, unit] = Array.from(
        dialog.querySelectorAll<HTMLInputElement>('input[type="text"]'),
      );
      for (const [input, text] of [
        [label, `${prefix} fictício`],
        [value, '123'],
        [unit, 'unidade-demo'],
      ] as const) {
        input.value = text;
        input.dispatchEvent(new Event('input', { bubbles: true }));
      }
      dialog
        .querySelector<HTMLFormElement>('form')!
        .dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
      fixture.detectChanges();
    };

    openCapture();
    fixture.detectChanges();
    const dialog = page.querySelector<HTMLElement>('.triage-dialog')!;
    dialog.querySelector<HTMLTextAreaElement>('textarea')!.value = 'Motivo de teste fictício';
    dialog
      .querySelector<HTMLTextAreaElement>('textarea')!
      .dispatchEvent(new Event('input', { bubbles: true }));
    dialog
      .querySelector<HTMLFormElement>('form')!
      .dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    fixture.detectChanges();
    expect(page.querySelector('.triage-form-error')?.textContent).toContain('Preencha o motivo');
    expect(page.querySelectorAll('.triage-record')).toHaveLength(0);

    fillCapture('Motivo inicial inventado', 'Parâmetro A');
    expect(page.querySelectorAll('.triage-record')).toHaveLength(1);
    expect(page.querySelector('.triage-record')?.textContent).toContain('Avaliação inicial demo');
    expect(page.querySelector('.triage-record')?.textContent).toContain('Sem prioridade atribuída');

    openCapture();
    fixture.detectChanges();
    fillCapture('Motivo de reavaliação inventado', 'Parâmetro B');
    expect(page.querySelectorAll('.triage-record')).toHaveLength(2);
    expect(page.textContent).toContain('Reavaliação demo');
    expect(page.textContent).toContain('Motivo inicial inventado');
    expect(page.textContent).toContain('Motivo de reavaliação inventado');

    const newFixture = TestBed.createComponent(App);
    await newFixture.whenStable();
    newFixture.detectChanges();
    const newPage = newFixture.nativeElement as HTMLElement;
    newPage.querySelector<HTMLButtonElement>('button[aria-label="Triagem"]')!.click();
    newFixture.detectChanges();
    expect(newPage.querySelectorAll('.triage-record')).toHaveLength(0);
  });

  it('opens the consultation sandbox with only active synthetic encounters', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    fixture.detectChanges();

    const page = fixture.nativeElement as HTMLElement;
    page.querySelector<HTMLButtonElement>('button[aria-label="Consultas"]')!.click();
    fixture.detectChanges();

    expect(page.textContent).toContain('Rascunhos de consulta');
    expect(page.textContent).toContain('não usar com pacientes');
    expect(page.textContent).toContain('Não há modelo de nota aprovado/configurado');
    expect(page.querySelectorAll('.encounter-visit-row')).toHaveLength(2);
    expect(page.textContent).toContain('DEMO-002');
    expect(page.textContent).toContain('DEMO-005');
    expect(page.querySelector('.encounter-visits-panel')?.textContent).not.toContain('DEMO-001');
  });

  it('stores consultation notes only as unsigned local drafts and appends new drafts', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    fixture.detectChanges();

    const page = fixture.nativeElement as HTMLElement;
    page.querySelector<HTMLButtonElement>('button[aria-label="Consultas"]')!.click();
    fixture.detectChanges();

    const openEditor = () =>
      page
        .querySelector<HTMLButtonElement>('button[aria-label="Abrir rascunho para DEMO-002"]')!
        .click();
    const submitDraft = (text: string) => {
      const editor = page.querySelector<HTMLElement>('.encounter-editor')!;
      const textarea = editor.querySelector<HTMLTextAreaElement>('textarea')!;
      textarea.value = text;
      textarea.dispatchEvent(new Event('input', { bubbles: true }));
      editor
        .querySelector<HTMLFormElement>('form')!
        .dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
      fixture.detectChanges();
    };

    openEditor();
    fixture.detectChanges();
    const editor = page.querySelector<HTMLElement>('.encounter-editor')!;
    editor
      .querySelector<HTMLFormElement>('form')!
      .dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    fixture.detectChanges();
    expect(page.querySelector('.encounter-editor .form-error')?.textContent).toContain(
      'escreva uma nota fictícia',
    );
    expect(page.querySelectorAll('.encounter-note')).toHaveLength(0);

    submitDraft('Nota inicial totalmente fictícia.');
    expect(page.querySelectorAll('.encounter-note')).toHaveLength(1);
    expect(page.querySelector('.encounter-note')?.textContent).toContain('Não assinado');
    expect(page.querySelector('.encounter-note')?.textContent).toContain(
      'Nota inicial totalmente fictícia.',
    );

    openEditor();
    fixture.detectChanges();
    submitDraft('Segundo rascunho inventado; o anterior permanece.');
    expect(page.querySelectorAll('.encounter-note')).toHaveLength(2);
    expect(page.textContent).toContain('Nota inicial totalmente fictícia.');
    expect(page.textContent).toContain('Segundo rascunho inventado');
    expect(page.textContent).not.toContain('Assinar nota');

    const newFixture = TestBed.createComponent(App);
    await newFixture.whenStable();
    newFixture.detectChanges();
    const newPage = newFixture.nativeElement as HTMLElement;
    newPage.querySelector<HTMLButtonElement>('button[aria-label="Consultas"]')!.click();
    newFixture.detectChanges();
    expect(newPage.querySelectorAll('.encounter-note')).toHaveLength(0);
  });

  it('moves focus into the consultation editor and restores it after cancellation', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    fixture.detectChanges();

    const page = fixture.nativeElement as HTMLElement;
    page.querySelector<HTMLButtonElement>('button[aria-label="Consultas"]')!.click();
    fixture.detectChanges();
    const trigger = page.querySelector<HTMLButtonElement>(
      'button[aria-label="Abrir rascunho para DEMO-002"]',
    )!;
    trigger.focus();
    trigger.click();
    fixture.detectChanges();
    await new Promise((resolve) => setTimeout(resolve, 0));

    const textarea = page.querySelector<HTMLTextAreaElement>('.encounter-editor textarea');
    expect(textarea).not.toBeNull();
    expect(document.activeElement).toBe(textarea);

    page.querySelector<HTMLButtonElement>('.encounter-editor button[type="button"]')!.click();
    fixture.detectChanges();
    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(page.querySelector('.encounter-editor')).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });

  it('has no axe accessibility violations on demo views and dialogs', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    fixture.detectChanges();

    const page = fixture.nativeElement as HTMLElement;
    const canvasContextSpy = vi.spyOn(HTMLCanvasElement.prototype, 'getContext');
    canvasContextSpy.mockImplementation(() => null);
    const violations: string[] = [];
    const checkAccessibility = async (state: string) => {
      const result = await axe.run(page, {
        runOnly: {
          type: 'tag',
          values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'],
        },
        rules: {
          // jsdom has no browser layout/canvas; contrast needs a real-browser audit.
          'color-contrast': { enabled: false },
        },
      });
      violations.push(
        ...result.violations.map(
          (violation) =>
            `${state}: ${violation.id} (${violation.nodes.map((node) => node.target.join(' ')).join(', ')})`,
        ),
      );
    };

    await checkAccessibility('overview');
    page.querySelector<HTMLButtonElement>('.page-heading .button-primary')!.click();
    fixture.detectChanges();
    await checkAccessibility('arrival dialog');
    page.querySelector<HTMLButtonElement>('.arrival-dialog .dialog-close')!.click();
    fixture.detectChanges();

    page.querySelector<HTMLButtonElement>('button[aria-label="Pacientes"]')!.click();
    fixture.detectChanges();
    await checkAccessibility('patients');
    page.querySelector<HTMLButtonElement>('.patient-page-heading .button-primary')!.click();
    fixture.detectChanges();
    await checkAccessibility('patient creation dialog');
    page.querySelector<HTMLButtonElement>('.patient-dialog .dialog-close')!.click();
    fixture.detectChanges();

    page.querySelector<HTMLButtonElement>('.patient-scenario-button')!.click();
    fixture.detectChanges();
    await checkAccessibility('possible duplicate dialog');
    page.querySelector<HTMLButtonElement>('.duplicate-dialog .dialog-close')!.click();
    fixture.detectChanges();

    page.querySelector<HTMLButtonElement>('button[aria-label="Triagem"]')!.click();
    fixture.detectChanges();
    await checkAccessibility('triage capture view');
    page
      .querySelector<HTMLButtonElement>(
        'button[aria-label="Adicionar observação fictícia para DEMO-001"]',
      )!
      .click();
    fixture.detectChanges();
    await checkAccessibility('triage capture dialog');
    page
      .querySelector<HTMLButtonElement>(
        '.triage-dialog [aria-label="Fechar captura de demonstração"]',
      )!
      .click();
    fixture.detectChanges();

    page.querySelector<HTMLButtonElement>('button[aria-label="Consultas"]')!.click();
    fixture.detectChanges();
    await checkAccessibility('consultation view');
    page
      .querySelector<HTMLButtonElement>('button[aria-label="Abrir rascunho para DEMO-002"]')!
      .click();
    fixture.detectChanges();
    await checkAccessibility('consultation draft editor');

    expect(violations).toEqual([]);
  });

  it('moves dialog focus, traps Tab navigation, and restores focus after Escape', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    fixture.detectChanges();

    const page = fixture.nativeElement as HTMLElement;
    page.querySelector<HTMLButtonElement>('button[aria-label="Pacientes"]')!.click();
    fixture.detectChanges();
    const trigger = page.querySelector<HTMLButtonElement>('.patient-page-heading .button-primary')!;
    trigger.focus();
    trigger.click();
    fixture.detectChanges();
    await new Promise((resolve) => setTimeout(resolve, 0));

    const dialog = page.querySelector<HTMLElement>('.patient-dialog');
    const heading = dialog?.querySelector<HTMLElement>('h2[tabindex="-1"]');
    expect(heading).not.toBeNull();
    expect(document.activeElement).toBe(heading);

    const focusable = Array.from(
      dialog!.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    last.focus();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', bubbles: true }));
    expect(document.activeElement).toBe(first);

    first.focus();
    document.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true }),
    );
    expect(document.activeElement).toBe(last);

    heading!.focus();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', bubbles: true }));
    expect(document.activeElement).toBe(first);

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    fixture.detectChanges();
    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(page.querySelector('.patient-dialog')).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });

  it('closes arrival and duplicate dialogs with Escape and restores the opener', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    fixture.detectChanges();

    const page = fixture.nativeElement as HTMLElement;
    const arrivalTrigger = page.querySelector<HTMLButtonElement>('.page-heading .button-primary')!;
    arrivalTrigger.focus();
    arrivalTrigger.click();
    fixture.detectChanges();
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(document.activeElement?.textContent).toContain('Simular uma chegada');

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    fixture.detectChanges();
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(page.querySelector('[aria-labelledby="arrival-title"]')).toBeNull();
    expect(document.activeElement).toBe(arrivalTrigger);

    page.querySelector<HTMLButtonElement>('button[aria-label="Pacientes"]')!.click();
    fixture.detectChanges();
    const duplicateTrigger = page.querySelector<HTMLButtonElement>('.patient-scenario-button')!;
    duplicateTrigger.focus();
    duplicateTrigger.click();
    fixture.detectChanges();
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(document.activeElement?.textContent).toContain('Possível registo existente');

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    fixture.detectChanges();
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(page.querySelector('.duplicate-dialog')).toBeNull();
    expect(document.activeElement).toBe(duplicateTrigger);
  });

  it('traps focus in the triage demo dialog and restores the opener after Escape', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    fixture.detectChanges();

    const page = fixture.nativeElement as HTMLElement;
    page.querySelector<HTMLButtonElement>('button[aria-label="Triagem"]')!.click();
    fixture.detectChanges();
    const trigger = page.querySelector<HTMLButtonElement>(
      'button[aria-label="Adicionar observação fictícia para DEMO-001"]',
    )!;
    trigger.focus();
    trigger.click();
    fixture.detectChanges();
    await new Promise((resolve) => setTimeout(resolve, 0));

    const dialog = page.querySelector<HTMLElement>('.triage-dialog');
    const heading = dialog?.querySelector<HTMLElement>('#triage-dialog-title');
    expect(document.activeElement).toBe(heading);
    const focusable = Array.from(
      dialog!.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    last.focus();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', bubbles: true }));
    expect(document.activeElement).toBe(first);
    first.focus();
    document.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true }),
    );
    expect(document.activeElement).toBe(last);

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    fixture.detectChanges();
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(page.querySelector('.triage-dialog')).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });

  it('shows possible duplicate candidates without merging or creating records', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    fixture.detectChanges();

    const page = fixture.nativeElement as HTMLElement;
    page.querySelector<HTMLButtonElement>('button[aria-label="Pacientes"]')!.click();
    fixture.detectChanges();
    page.querySelector<HTMLButtonElement>('.patient-scenario-button')!.click();
    fixture.detectChanges();

    expect(page.querySelector('.duplicate-dialog')?.textContent).toContain('DEMO-P-002');
    expect(page.querySelector('.duplicate-dialog')?.textContent).toContain('não cria nem funde');
    page.querySelector<HTMLButtonElement>('.duplicate-dialog .button-primary')!.click();
    fixture.detectChanges();

    expect(page.querySelectorAll('.patient-row')).toHaveLength(1);
    expect(page.querySelector('.patient-row')?.textContent).toContain('DEMO-P-002');
    expect(page.querySelector('.patient-stats-grid .stat-value')?.textContent).toContain('3');
    expect(page.textContent).toContain('nenhum registo foi fundido ou criado');

    const search = page.querySelector<HTMLInputElement>('.patient-search input');
    search!.value = '';
    search!.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(page.querySelectorAll('.patient-row')).toHaveLength(3);
  });
});
