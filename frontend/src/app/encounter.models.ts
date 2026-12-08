export interface DemoEncounterNote {
  id: string;
  visitCode: string;
  createdAt: string;
  status: 'draft';
  text: string;
}

export type NewDemoEncounterNote = Omit<DemoEncounterNote, 'id'>;
