import {
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  Output,
  inject,
  signal,
} from '@angular/core';
import type {
  DemoTriageAssessment,
  DemoTriageKind,
  NewDemoTriageAssessment,
  TriageObservation,
  TriageVisit,
} from './triage.models';

interface ObservationDraft extends TriageObservation {
  id: number;
}

@Component({
  selector: 'app-triage-view',
  standalone: true,
  templateUrl: './triage-view.html',
  styleUrl: './triage-view.scss',
})
export class TriageView {
  private readonly hostElement = inject<ElementRef<HTMLElement>>(ElementRef);

  @Input({ required: true }) visits: TriageVisit[] = [];
  @Input({ required: true }) assessments: DemoTriageAssessment[] = [];
  @Output() assessmentSaved = new EventEmitter<NewDemoTriageAssessment>();

  protected readonly isDialogOpen = signal(false);
  protected readonly selectedVisitCode = signal('');
  protected readonly reason = signal('');
  protected readonly observationDrafts = signal<ObservationDraft[]>([]);
  protected readonly formError = signal('');

  private nextObservationId = 1;
  private dialogFocusTimer?: ReturnType<typeof setTimeout>;
  private dialogTrigger: HTMLElement | null = null;
  private readonly dialogFocusableSelector =
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

  protected openDialog(visitCode: string): void {
    if (!this.visits.some((visit) => visit.code === visitCode && visit.status !== 'completed'))
      return;

    this.selectedVisitCode.set(visitCode);
    this.reason.set('');
    this.formError.set('');
    this.observationDrafts.set([this.newObservationDraft()]);
    this.dialogTrigger =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    this.isDialogOpen.set(true);
    this.moveFocusIntoDialog();
  }

  protected closeDialog(): void {
    this.isDialogOpen.set(false);
    this.reason.set('');
    this.observationDrafts.set([]);
    this.formError.set('');
    this.restoreDialogFocus();
  }

  protected updateReason(event: Event): void {
    this.reason.set((event.target as HTMLTextAreaElement).value);
    this.formError.set('');
  }

  protected updateObservation(id: number, field: 'label' | 'value' | 'unit', event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.observationDrafts.update((rows) =>
      rows.map((row) => (row.id === id ? { ...row, [field]: value } : row)),
    );
    this.formError.set('');
  }

  protected addObservation(): void {
    this.observationDrafts.update((rows) => [...rows, this.newObservationDraft()]);
    this.formError.set('');
  }

  protected removeObservation(id: number): void {
    this.observationDrafts.update((rows) => rows.filter((row) => row.id !== id));
    this.formError.set('');
  }

  protected saveAssessment(event: Event): void {
    event.preventDefault();
    const reason = this.reason().trim();
    const observations = this.observationDrafts().map(({ label, value, unit }) => ({
      label: label.trim(),
      value: value.trim(),
      unit: unit.trim(),
    }));

    if (
      !reason ||
      observations.length === 0 ||
      observations.some(
        (observation) => !observation.label || !observation.value || !observation.unit,
      )
    ) {
      this.formError.set(
        'Preencha o motivo e cada observação fictícia com parâmetro, valor e unidade.',
      );
      return;
    }

    const visitCode = this.selectedVisitCode();
    const kind: DemoTriageKind = this.assessments.some(
      (assessment) => assessment.visitCode === visitCode,
    )
      ? 'reassessment'
      : 'initial';

    this.assessmentSaved.emit({
      visitCode,
      recordedAt: this.currentTime(),
      kind,
      reason,
      observations,
    } satisfies NewDemoTriageAssessment);
    this.closeDialog();
  }

  protected assessmentCount(visitCode: string): number {
    return this.assessments.filter((assessment) => assessment.visitCode === visitCode).length;
  }

  protected assessmentKindLabel(kind: DemoTriageKind): string {
    return kind === 'initial' ? 'Avaliação inicial demo' : 'Reavaliação demo';
  }

  protected statusLabel(status: TriageVisit['status']): string {
    switch (status) {
      case 'waiting':
        return 'À espera';
      case 'in-progress':
        return 'Em atendimento';
      case 'completed':
        return 'Concluído';
    }
  }

  @HostListener('document:keydown', ['$event'])
  protected handleDialogKeydown(event: KeyboardEvent): void {
    if (!this.isDialogOpen()) return;

    const dialog = this.hostElement.nativeElement.querySelector<HTMLElement>(
      '.triage-dialog[role="dialog"]',
    );
    if (!dialog) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      this.closeDialog();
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

  private newObservationDraft(): ObservationDraft {
    return { id: this.nextObservationId++, label: '', value: '', unit: '' };
  }

  private moveFocusIntoDialog(): void {
    if (this.dialogFocusTimer) clearTimeout(this.dialogFocusTimer);
    this.dialogFocusTimer = setTimeout(() => {
      this.hostElement.nativeElement
        .querySelector<HTMLElement>('.triage-dialog h2[tabindex="-1"]')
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
}
