export type FluidCategory = 'Crystalloid' | 'Colloid';

export type Tonicity = 'Isotonic' | 'Hypotonic' | 'Hypertonic';

export interface Fluid {
  id: string;
  name: string;
  shortName?: string;
  category: FluidCategory;
  tonicity: Tonicity;
  tonicityDetail?: string; // e.g. "Isotonic -> becomes hypotonic"
  contents: string[];
  uses: string[];
  avoids: string[];
  tip: string;
  color: string; // Tailwind color class for border/accent
}

export interface Scenario {
  id: string;
  condition: string;
  recommendation: string[];
  notes?: string;
  severity?: 'Mild' | 'Severe';
}

export interface MemoryTrick {
  title: string;
  description: string;
  icon: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}