import { Component, ElementRef, HostListener, computed, inject, signal } from '@angular/core';
import type { DemoEncounterNote, NewDemoEncounterNote } from './encounter.models';
import { EncounterView } from './encounter-view';
import type { DemoTriageAssessment, NewDemoTriageAssessment, TriageVisit } from './triage.models';
import { TriageView } from './triage-view';

type VisitStatus = TriageVisit['status'];
type QueueFilter = 'all' | VisitStatus;
type VisitSource = 'Marcação' | 'Espontâneo';
type DemoDocumentState = 'not-presented' | 'synthetic-bi' | 'synthetic-passport';
type DemoRegistrationStatus = 'provisional' | 'synthetic';
type AppView = 'overview' | 'patients' | 'triage' | 'encounters';

interface DemoVisit extends TriageVisit {
  source: VisitSource;
}

interface DemoPatient {
  id: string;
  code: string;
  documentState: DemoDocumentState;
  registrationStatus: DemoRegistrationStatus;
  createdAt: string;
}

interface DemoActivity {
  id: number;
  time: string;
  message: string;
  code: string;
  kind: 'arrival' | 'called' | 'completed';
}

const INITIAL_VISITS: DemoVisit[] = [
  {
    id: 'demo-001',
    code: 'DEMO-001',
    arrivalTime: '08:14',
    service: 'Consulta geral',
    source: 'Marcação',
    status: 'waiting',
  },
  {
    id: 'demo-002',
    code: 'DEMO-002',
    arrivalTime: '08:19',
    service: 'Consulta geral',
    source: 'Espontâneo',
    status: 'in-progress',
  },
  {
    id: 'demo-003',
    code: 'DEMO-003',
    arrivalTime: '08:26',
    service: 'Reavaliação',
    source: 'Marcação',
    status: 'waiting',
  },
  {
    id: 'demo-004',
    code: 'DEMO-004',
    arrivalTime: '08:31',
    service: 'Consulta geral',
    source: 'Espontâneo',
    status: 'completed',
  },
  {
    id: 'demo-005',
    code: 'DEMO-005',
    arrivalTime: '08:38',
    service: 'Consulta geral',
    source: 'Marcação',
    status: 'in-progress',
  },
  {
    id: 'demo-006',
    code: 'DEMO-006',
    arrivalTime: '08:46',
    service: 'Reavaliação',
    source: 'Espontâneo',
    status: 'waiting',
  },
];

const INITIAL_PATIENTS: DemoPatient[] = [
  {
    id: 'patient-demo-001',
    code: 'DEMO-P-001',
    documentState: 'not-presented',
    registrationStatus: 'provisional',
    createdAt: '08:26',
  },
  {
    id: 'patient-demo-002',
    code: 'DEMO-P-002',
    documentState: 'synthetic-bi',
    registrationStatus: 'synthetic',
    createdAt: '08:31',
  },
  {
    id: 'patient-demo-003',
    code: 'DEMO-P-003',
    documentState: 'synthetic-passport',
    registrationStatus: 'synthetic',
    createdAt: '08:42',
  },
];

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
  imports: [EncounterView, TriageView],
})
export class App {
  private readonly hostElement = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly activeNav = signal('Visão geral');
  protected readonly activeView = signal<AppView>('overview');
  protected readonly mobileMenuOpen = signal(false);
  protected readonly activeFilter = signal<QueueFilter>('all');
  protected readonly searchTerm = signal('');
  protected readonly patientSearchTerm = signal('');
  protected readonly visits = signal<DemoVisit[]>(INITIAL_VISITS);
  protected readonly patients = signal<DemoPatient[]>(INITIAL_PATIENTS);
  protected readonly triageAssessments = signal<DemoTriageAssessment[]>([]);
  protected readonly encounterNotes = signal<DemoEncounterNote[]>([]);
  protected readonly activity = signal<DemoActivity[]>([
    { id: 1, time: '08:46', message: 'Chegada registada', code: 'DEMO-006', kind: 'arrival' },
    { id: 2, time: '08:38', message: 'Atendimento iniciado', code: 'DEMO-005', kind: 'called' },
    { id: 3, time: '08:31', message: 'Atendimento concluído', code: 'DEMO-004', kind: 'completed' },
  ]);
  protected readonly isArrivalDialogOpen = signal(false);
  protected readonly isPatientDialogOpen = signal(false);
  protected readonly isDuplicateDialogOpen = signal(false);
  protected readonly selectedDocumentState = signal<DemoDocumentState>('not-presented');
  protected readonly toastMessage = signal('');
  protected readonly todayLabel = new Intl.DateTimeFormat('pt-AO', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(new Date());

  private nextDemoNumber = 7;
  private nextPatientNumber = 4;
  private nextTriageNumber = 1;
  private nextEncounterNoteNumber = 1;
  private toastTimer?: ReturnType<typeof setTimeout>;
  private dialogFocusTimer?: ReturnType<typeof setTimeout>;
  private dialogTrigger: HTMLElement | null = null;
  private readonly dialogFocusableSelector =
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

  protected readonly navItems = [
    { label: 'Visão geral', icon: 'overview', enabled: true },
    { label: 'Recepção', icon: 'reception', enabled: true },
    { label: 'Triagem', icon: 'triage', enabled: true },
    { label: 'Agenda', icon: 'calendar', enabled: false },
    { label: 'Pacientes', icon: 'patient', enabled: true },
    { label: 'Consultas', icon: 'consultation', enabled: true },
  ];

  protected readonly moduleItems = [
    { label: 'Laboratório', icon: 'lab' },
    { label: 'Farmácia', icon: 'pharmacy' },
    { label: 'Caixa', icon: 'cash' },
  ];

  protected readonly totalCount = computed(() => this.visits().length);
  protected readonly waitingCount = computed(
    () => this.visits().filter((visit) => visit.status === 'waiting').length,
  );
  protected readonly inProgressCount = computed(
    () => this.visits().filter((visit) => visit.status === 'in-progress').length,
  );
  protected readonly completedCount = computed(
    () => this.visits().filter((visit) => visit.status === 'completed').length,
  );
  protected readonly patientCount = computed(() => this.patients().length);
  protected readonly provisionalPatientCount = computed(
    () => this.patients().filter((patient) => patient.registrationStatus === 'provisional').length,
  );
  protected readonly documentedPatientCount = computed(
    () => this.patients().filter((patient) => patient.documentState !== 'not-presented').length,
  );
  protected readonly duplicateCandidate = computed(
    () => this.patients().find((patient) => patient.code === 'DEMO-P-002') ?? null,
  );
  protected readonly triageVisits = computed(() =>
    this.visits().filter((visit) => visit.status !== 'completed'),
  );
  protected readonly encounterVisits = computed(() =>
    this.visits().filter((visit) => visit.status === 'in-progress'),
  );

  protected addEncounterNote(note: NewDemoEncounterNote): void {
    const number = this.nextEncounterNoteNumber++;
    this.encounterNotes.update((current) => [
      { id: `encounter-note-demo-${number}`, ...note },
      ...current,
    ]);
    this.showToast('Rascunho fictício guardado apenas nesta sessão; não foi assinado.');
  }

  protected addTriageAssessment(assessment: NewDemoTriageAssessment): void {
    const number = this.nextTriageNumber++;
    this.triageAssessments.update((current) => [
      { id: `triage-demo-${number}`, ...assessment },
      ...current,
    ]);
    this.showToast(
      'Observações fictícias guardadas nesta sessão; nenhuma prioridade ou recomendação foi gerada.',
    );
  }

  protected readonly filteredVisits = computed(() => {
    const filter = this.activeFilter();
    const search = this.searchTerm().trim().toLocaleLowerCase('pt-AO');

    return this.visits().filter((visit) => {
      const matchesFilter = filter === 'all' || visit.status === filter;
      const searchable = `${visit.code} ${visit.service} ${visit.source}`.toLocaleLowerCase(
        'pt-AO',
      );
      return matchesFilter && (!search || searchable.includes(search));
    });
  });

  protected readonly filteredPatients = computed(() => {
    const search = this.patientSearchTerm().trim().toLocaleLowerCase('pt-AO');
    return this.patients().filter((patient) => {
      const searchable =
        `${patient.code} ${this.documentStateLabel(patient.documentState)} ${this.registrationStatusLabel(patient.registrationStatus)}`.toLocaleLowerCase(
          'pt-AO',
        );
      return !search || searchable.includes(search);
    });
  });

  protected toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
  }

  protected selectNav(label: string, enabled: boolean): void {
    this.mobileMenuOpen.set(false);
    if (!enabled) {
      this.showToast('Este módulo continua em desenho e não está disponível no protótipo.');
      return;
    }

    this.activeNav.set(label);
    if (label === 'Pacientes') {
      this.activeView.set('patients');
      return;
    }
    if (label === 'Triagem') {
      this.activeView.set('triage');
      return;
    }
    if (label === 'Consultas') {
      this.activeView.set('encounters');
      return;
    }

    this.activeView.set('overview');
    if (label === 'Recepção') {
      document.getElementById('queue')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  protected setFilter(filter: QueueFilter): void {
    this.activeFilter.set(filter);
  }

  protected updateSearch(event: Event): void {
    this.searchTerm.set((event.target as HTMLInputElement).value);
  }

  protected updatePatientSearch(event: Event): void {
    this.patientSearchTerm.set((event.target as HTMLInputElement).value);
  }

  protected openArrivalDialog(): void {
    this.isArrivalDialogOpen.set(true);
    this.moveFocusIntoDialog();
  }

  protected closeArrivalDialog(): void {
    this.isArrivalDialogOpen.set(false);
    this.restoreDialogFocus();
  }

  protected openPatientDialog(): void {
    this.selectedDocumentState.set('not-presented');
    this.isPatientDialogOpen.set(true);
    this.moveFocusIntoDialog();
  }

  protected closePatientDialog(): void {
    this.isPatientDialogOpen.set(false);
    this.restoreDialogFocus();
  }

  protected selectDocumentState(state: DemoDocumentState): void {
    this.selectedDocumentState.set(state);
  }

  protected createDemoPatient(): void {
    const number = this.nextPatientNumber++;
    const code = `DEMO-P-${String(number).padStart(3, '0')}`;
    const documentState = this.selectedDocumentState();
    const createdAt = this.currentTime();

    this.patients.update((current) => [
      ...current,
      {
        id: `patient-demo-${String(number).padStart(3, '0')}`,
        code,
        documentState,
        registrationStatus: documentState === 'not-presented' ? 'provisional' : 'synthetic',
        createdAt,
      },
    ]);
    this.isPatientDialogOpen.set(false);
    this.restoreDialogFocus();
    this.patientSearchTerm.set('');
    this.showToast(`${code} criado apenas nesta demonstração.`);
  }

  protected openDuplicateScenario(): void {
    if (!this.duplicateCandidate()) {
      this.showToast('O cenário de correspondência já não está disponível nesta sessão.');
      return;
    }
    this.isDuplicateDialogOpen.set(true);
    this.moveFocusIntoDialog();
  }

  protected closeDuplicateScenario(): void {
    this.isDuplicateDialogOpen.set(false);
    this.restoreDialogFocus();
  }

  @HostListener('document:keydown', ['$event'])
  protected handleDialogKeydown(event: KeyboardEvent): void {
    if (this.activeView() === 'triage') return;

    const dialog = this.hostElement.nativeElement.querySelector<HTMLElement>(
      '.modal-backdrop [role="dialog"]',
    );
    if (!dialog) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      if (this.isPatientDialogOpen()) {
        this.closePatientDialog();
      } else if (this.isDuplicateDialogOpen()) {
        this.closeDuplicateScenario();
      } else if (this.isArrivalDialogOpen()) {
        this.closeArrivalDialog();
      }
      return;
    }

    if (event.key !== 'Tab') return;

    const focusableElements = Array.from(
      dialog.querySelectorAll<HTMLElement>(this.dialogFocusableSelector),
    ).filter(
      (element) =>
        !element.closest('[hidden], [inert]') && element.getAttribute('aria-hidden') !== 'true',
    );

    if (focusableElements.length === 0) {
      event.preventDefault();
      dialog.focus();
      return;
    }

    const first = focusableElements[0];
    const last = focusableElements[focusableElements.length - 1];
    const activeIndex = focusableElements.indexOf(document.activeElement as HTMLElement);

    if (activeIndex === -1) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    } else if (event.shiftKey && activeIndex === 0) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && activeIndex === focusableElements.length - 1) {
      event.preventDefault();
      first.focus();
    }
  }

  protected viewDuplicateCandidate(): void {
    const candidate = this.duplicateCandidate();
    if (!candidate) return;

    this.patientSearchTerm.set(candidate.code);
    this.isDuplicateDialogOpen.set(false);
    this.restoreDialogFocus();
    this.showToast(`${candidate.code} seleccionado; nenhum registo foi fundido ou criado.`);
  }

  protected documentStateLabel(state: DemoDocumentState): string {
    switch (state) {
      case 'not-presented':
        return 'Documento não apresentado';
      case 'synthetic-bi':
        return 'BI fictício';
      case 'synthetic-passport':
        return 'Passaporte fictício';
    }
  }

  protected registrationStatusLabel(status: DemoRegistrationStatus): string {
    return status === 'provisional' ? 'Provisório' : 'Cadastro sintético';
  }

  protected trackPatient(_index: number, patient: DemoPatient): string {
    return patient.id;
  }

  protected simulateArrival(source: VisitSource): void {
    const number = this.nextDemoNumber++;
    const code = `DEMO-${String(number).padStart(3, '0')}`;
    const arrivalTime = this.currentTime();

    this.visits.update((current) => [
      {
        id: code.toLowerCase(),
        code,
        arrivalTime,
        service: 'Consulta geral',
        source,
        status: 'waiting',
      },
      ...current,
    ]);
    this.addActivity('Chegada fictícia registada', code, 'arrival', arrivalTime);
    this.isArrivalDialogOpen.set(false);
    this.restoreDialogFocus();
    this.activeFilter.set('all');
    this.searchTerm.set('');
    this.showToast(`${code} adicionado apenas a esta demonstração.`);
  }

  protected callVisit(visit: DemoVisit): void {
    if (visit.status !== 'waiting') return;

    this.visits.update((current) =>
      current.map((item) => (item.id === visit.id ? { ...item, status: 'in-progress' } : item)),
    );
    this.addActivity('Atendimento iniciado', visit.code, 'called');
    this.showToast(`${visit.code} foi chamado na simulação.`);
  }

  protected completeVisit(visit: DemoVisit): void {
    if (visit.status !== 'in-progress') return;

    this.visits.update((current) =>
      current.map((item) => (item.id === visit.id ? { ...item, status: 'completed' } : item)),
    );
    this.addActivity('Atendimento concluído', visit.code, 'completed');
    this.showToast(`${visit.code} foi concluído na simulação.`);
  }

  protected statusLabel(status: VisitStatus): string {
    switch (status) {
      case 'waiting':
        return 'À espera';
      case 'in-progress':
        return 'Em atendimento';
      case 'completed':
        return 'Concluído';
    }
  }

  protected showUnavailableModule(label: string): void {
    this.showToast(`${label} é opcional e continua fora deste protótipo.`);
  }

  protected dismissToast(): void {
    this.toastMessage.set('');
    if (this.toastTimer) clearTimeout(this.toastTimer);
  }

  protected trackVisit(_index: number, visit: DemoVisit): string {
    return visit.id;
  }

  private moveFocusIntoDialog(): void {
    this.dialogTrigger =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (this.dialogFocusTimer) clearTimeout(this.dialogFocusTimer);
    this.dialogFocusTimer = setTimeout(() => {
      this.hostElement.nativeElement
        .querySelector<HTMLElement>('.modal-backdrop [role="dialog"] h2[tabindex="-1"]')
        ?.focus();
      this.dialogFocusTimer = undefined;
    }, 0);
  }

  private restoreDialogFocus(): void {
    if (this.dialogFocusTimer) clearTimeout(this.dialogFocusTimer);
    this.dialogFocusTimer = setTimeout(() => {
      if (this.dialogTrigger?.isConnected) this.dialogTrigger.focus();
      this.dialogTrigger = null;
      this.dialogFocusTimer = undefined;
    }, 0);
  }

  private currentTime(): string {
    return new Intl.DateTimeFormat('pt-AO', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  }

  private addActivity(
    message: string,
    code: string,
    kind: DemoActivity['kind'],
    time?: string,
  ): void {
    this.activity.update((current) =>
      [{ id: Date.now(), time: time ?? this.currentTime(), message, code, kind }, ...current].slice(
        0,
        4,
      ),
    );
  }

  protected showToast(message: string): void {
    this.toastMessage.set(message);
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toastMessage.set(''), 3600);
  }
}
