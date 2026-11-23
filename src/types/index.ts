export type MachineStatus = 'normal' | 'perhatian' | 'gangguan';

export type AlertPriority = 'kritis' | 'sedang' | 'info';

export interface MachineComponent {
  id: string;
  name: string;
  function: string;
  beginnerExplanation: string;
  maintenanceTip: string;
  safetyCaution: string;
  xPercent: number; // For interactive visual hotspot
  yPercent: number;
}

export interface WorkflowStage {
  step: number;
  name: string;
  description: string;
  type: 'input' | 'proses' | 'output';
}

export interface Machine {
  id: string; // e.g. CVY-01
  name: string;
  type: string;
  location: string;
  status: MachineStatus;
  statusLabel: string;
  temperature: number; // °C
  temperatureMax: number;
  speedOrRpm: number;
  speedUnit: string;
  vibration: number; // mm/s
  vibrationMax: number;
  pressure?: number; // bar
  pressureMax?: number;
  lastUpdated: string;
  attentionParameter: string | null;
  imageUrl: string;
  summary: string;
  mainFunction: string;
  howItWorks: string[];
  components: MachineComponent[];
  workflow: WorkflowStage[];
  specifications: { label: string; value: string }[];
}

export interface MachineAlert {
  id: string;
  machineId: string;
  machineName: string;
  title: string;
  priority: AlertPriority;
  timestamp: string;
  meaning: string;
  possibleCauses: string[];
  safeInitialChecks: string[];
  recommendations: string[];
  status: 'Aktif' | 'Ditindaklanjuti' | 'Terselesaikan';
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface OperationStep {
  stepNumber: number;
  title: string;
  subtitle: string;
  durationEst: string;
  safetyNotice: string;
  instructions: string[];
  beginnerExplanation: string;
  whatToLookFor: string;
  avoidThis: string;
}

export interface MachineOperationGuide {
  machineId: string;
  machineName: string;
  steps: OperationStep[];
  quiz: QuizQuestion[];
}

export interface LearningModule {
  id: string;
  title: string;
  category: string;
  readTime: string;
  level: 'Pemula' | 'Dasar' | 'Menengah';
  summary: string;
  sections: {
    heading: string;
    body: string;
    keyPoints?: string[];
  }[];
  safetyHighlight: string;
  quiz: QuizQuestion[];
}

export interface TechnicianRequest {
  id: string;
  ticketCode: string;
  machineId: string;
  machineName: string;
  category: string;
  urgency: 'Rendah' | 'Sedang' | 'Mendesak';
  description: string;
  reporterName: string;
  shift: string;
  status: 'Menunggu' | 'Diproses' | 'Selesai';
  timestamp: string;
  assignedTechnician?: string;
  notes?: string;
}

export interface MachineHistoryLog {
  id: string;
  timestamp: string;
  machineId: string;
  machineName: string;
  prevStatus: MachineStatus;
  newStatus: MachineStatus;
  eventTitle: string;
  recordedAction: string;
  followUpStatus: string;
}

export interface SensorDataPoint {
  time: string;
  temperature: number;
  vibration: number;
  speed: number;
}
