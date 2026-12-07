import { Component, computed, signal } from '@angular/core';

type VisitStatus = 'waiting' | 'in-progress' | 'completed';
type QueueFilter = 'all' | VisitStatus;

type VisitSource = 'Marcação' | 'Espontâneo';

interface DemoVisit {
  id: string;
  code: string;
  arrivalTime: string;
  service: string;
  source: VisitSource;
  status: VisitStatus;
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

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly activeNav = signal('Visão geral');
  protected readonly mobileMenuOpen = signal(false);
  protected readonly activeFilter = signal<QueueFilter>('all');
  protected readonly searchTerm = signal('');
  protected readonly visits = signal<DemoVisit[]>(INITIAL_VISITS);
  protected readonly activity = signal<DemoActivity[]>([
    { id: 1, time: '08:46', message: 'Chegada registada', code: 'DEMO-006', kind: 'arrival' },
    { id: 2, time: '08:38', message: 'Atendimento iniciado', code: 'DEMO-005', kind: 'called' },
    { id: 3, time: '08:31', message: 'Atendimento concluído', code: 'DEMO-004', kind: 'completed' },
  ]);
  protected readonly isArrivalDialogOpen = signal(false);
  protected readonly toastMessage = signal('');
  protected readonly todayLabel = new Intl.DateTimeFormat('pt-AO', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(new Date());

  private nextDemoNumber = 7;
  private toastTimer?: ReturnType<typeof setTimeout>;

  protected readonly navItems = [
    { label: 'Visão geral', icon: 'overview', enabled: true },
    { label: 'Recepção', icon: 'reception', enabled: true },
    { label: 'Agenda', icon: 'calendar', enabled: false },
    { label: 'Pacientes', icon: 'patient', enabled: false },
    { label: 'Consultas', icon: 'consultation', enabled: false },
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

  protected openArrivalDialog(): void {
    this.isArrivalDialogOpen.set(true);
  }

  protected closeArrivalDialog(): void {
    this.isArrivalDialogOpen.set(false);
  }

  protected simulateArrival(source: VisitSource): void {
    const number = this.nextDemoNumber++;
    const code = `DEMO-${String(number).padStart(3, '0')}`;
    const arrivalTime = new Intl.DateTimeFormat('pt-AO', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());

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

  private addActivity(
    message: string,
    code: string,
    kind: DemoActivity['kind'],
    time?: string,
  ): void {
    const activityTime =
      time ??
      new Intl.DateTimeFormat('pt-AO', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(new Date());

    this.activity.update((current) =>
      [{ id: Date.now(), time: activityTime, message, code, kind }, ...current].slice(0, 4),
    );
  }

  protected showToast(message: string): void {
    this.toastMessage.set(message);
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toastMessage.set(''), 3600);
  }
}
