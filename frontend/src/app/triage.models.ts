export type TriageVisitStatus = 'waiting' | 'in-progress' | 'completed';
export type DemoTriageKind = 'initial' | 'reassessment';

export interface TriageVisit {
  id: string;
  code: string;
  arrivalTime: string;
  service: string;
  status: TriageVisitStatus;
}

export interface TriageObservation {
  label: string;
  value: string;
  unit: string;
}

export interface DemoTriageAssessment {
  id: string;
  visitCode: string;
  recordedAt: string;
  kind: DemoTriageKind;
  reason: string;
  observations: TriageObservation[];
}

export type NewDemoTriageAssessment = Omit<DemoTriageAssessment, 'id'>;
