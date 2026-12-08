import { Component, ElementRef, EventEmitter, Input, Output, inject, signal } from '@angular/core';
import type { DemoEncounterNote, NewDemoEncounterNote } from './encounter.models';
import type { TriageVisit } from './triage.models';

@Component({
  selector: 'app-encounter-view',
  standalone: true,
  templateUrl: './encounter-view.html',
  styleUrl: './encounter-view.scss',
})
export class EncounterView {
  private readonly hostElement = inject<ElementRef<HTMLElement>>(ElementRef);

  @Input({ required: true }) visits: TriageVisit[] = [];
  @Input({ required: true }) notes: DemoEncounterNote[] = [];
  @Output() noteSaved = new EventEmitter<NewDemoEncounterNote>();

  protected readonly selectedVisitCode = signal('');
  protected readonly draftText = signal('');
  protected readonly formError = signal('');

  private editorTrigger: HTMLElement | null = null;
  private editorFocusTimer?: ReturnType<typeof setTimeout>;

  protected openEditor(visitCode: string): void {
    if (!this.visits.some((visit) => visit.code === visitCode && visit.status === 'in-progress')) {
      return;
    }

    this.editorTrigger =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    this.selectedVisitCode.set(visitCode);
    this.draftText.set('');
    this.formError.set('');
    if (this.editorFocusTimer) clearTimeout(this.editorFocusTimer);
    this.editorFocusTimer = setTimeout(() => {
      this.hostElement.nativeElement
        .querySelector<HTMLTextAreaElement>('.encounter-editor textarea')
        ?.focus();
      this.editorFocusTimer = undefined;
    }, 0);
  }

  protected closeEditor(): void {
    this.selectedVisitCode.set('');
    this.draftText.set('');
    this.formError.set('');
    if (this.editorFocusTimer) clearTimeout(this.editorFocusTimer);
    this.editorFocusTimer = setTimeout(() => {
      if (this.editorTrigger?.isConnected) this.editorTrigger.focus();
      this.editorTrigger = null;
      this.editorFocusTimer = undefined;
    }, 0);
  }

  protected updateDraft(event: Event): void {
    this.draftText.set((event.target as HTMLTextAreaElement).value);
    this.formError.set('');
  }

  protected saveDraft(event: Event): void {
    event.preventDefault();
    const text = this.draftText().trim();
    const visitCode = this.selectedVisitCode();
    const visitExists = this.visits.some(
      (visit) => visit.code === visitCode && visit.status === 'in-progress',
    );

    if (!visitExists || !text) {
      this.formError.set('Escolha um cenário disponível e escreva uma nota fictícia para guardar.');
      return;
    }

    this.noteSaved.emit({
      visitCode,
      createdAt: this.currentTime(),
      status: 'draft',
      text,
    });
    this.closeEditor();
  }

  protected noteCountForVisit(visitCode: string): number {
    return this.notes.filter((note) => note.visitCode === visitCode).length;
  }

  protected trackNote(_index: number, note: DemoEncounterNote): string {
    return note.id;
  }

  private currentTime(): string {
    return new Intl.DateTimeFormat('pt-AO', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  }
}
