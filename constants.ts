import { Fluid, Scenario, MemoryTrick } from './types';

export const FLUIDS: Fluid[] = [
  {
    id: 'ns',
    name: 'Normal Saline (0.9% NaCl)',
    shortName: 'NS',
    category: 'Crystalloid',
    tonicity: 'Isotonic',
    contents: ['Na+ 154', 'Cl- 154'],
    uses: ['Shock', 'Dehydration', 'Vomiting/Diarrhea', 'Hyponatremia', 'Fluid resuscitation'],
    avoids: ['Heart failure', 'Renal failure', 'Hyperchloremic acidosis'],
    tip: 'Neutral Solution (safe in most emergencies)',
    color: 'blue-500'
  },
  {
    id: 'rl',
    name: 'Ringer Lactate',
    shortName: 'RL',
    category: 'Crystalloid',
    tonicity: 'Isotonic',
    contents: ['Na+', 'K+', 'Ca2+', 'Cl-', 'Lactate'],
    uses: ['Burns', 'Trauma', 'Surgery', 'Acidosis'],
    avoids: ['Liver failure', 'Hyperkalemia'],
    tip: 'Replacement for Losses (trauma/burns)',
    color: 'teal-500'
  },
  {
    id: 'd5w',
    name: 'Dextrose 5%',
    shortName: 'D5W',
    category: 'Crystalloid',
    tonicity: 'Isotonic',
    tonicityDetail: 'Isotonic → becomes hypotonic in body',
    contents: ['Glucose (50g/L)'],
    uses: ['Dehydration', 'Hypernatremia', 'Hypoglycemia'],
    avoids: ['Head injury (risk of cerebral edema)'],
    tip: '"Brain Swell" → Avoid in head trauma',
    color: 'yellow-500'
  },
  {
    id: 'd10w',
    name: 'D10W',
    shortName: 'D10W',
    category: 'Crystalloid',
    tonicity: 'Hypertonic',
    contents: ['Glucose (100g/L)'],
    uses: ['Severe hypoglycemia', 'Total parenteral nutrition (TPN) starting'],
    avoids: [],
    tip: 'Double sugar = Emergency glucose',
    color: 'purple-500'
  },
  {
    id: 'half_ns',
    name: 'Half Normal Saline (0.45% NaCl)',
    shortName: '0.45% NS',
    category: 'Crystalloid',
    tonicity: 'Hypotonic',
    contents: ['Na+ 77', 'Cl- 77'],
    uses: ['Cellular dehydration', 'Hypernatremia'],
    avoids: ['Stroke', 'Burns', 'Trauma'],
    tip: 'HALF strength → pulls water INTO cells',
    color: 'orange-400'
  },
  {
    id: 'hyper_saline',
    name: 'Hypertonic Saline (3%, 5%, 7%)',
    shortName: '3% NaCl',
    category: 'Crystalloid',
    tonicity: 'Hypertonic',
    tonicityDetail: 'Strong hypertonic',
    contents: ['High Na+', 'High Cl-'],
    uses: ['Severe hyponatremia', 'Cerebral edema'],
    avoids: ['Renal disease', 'Fluid overload'],
    tip: '"Brain Saver" for cerebral edema',
    color: 'red-500'
  },
  {
    id: 'albumin',
    name: 'Albumin',
    category: 'Colloid',
    tonicity: 'Isotonic',
    tonicityDetail: 'Natural colloid',
    contents: ['Albumin protein'],
    uses: ['Burns', 'Hypoproteinemia', 'Ascites'],
    avoids: [],
    tip: 'Plasma Expander',
    color: 'indigo-400'
  },
  {
    id: 'dextran',
    name: 'Dextran',
    category: 'Colloid',
    tonicity: 'Isotonic',
    tonicityDetail: 'Synthetic colloid',
    contents: ['Polysaccharides'],
    uses: ['Shock'],
    avoids: ['Renal failure'],
    tip: '"Dense fluid" (thick)',
    color: 'slate-500'
  },
  {
    id: 'hes',
    name: 'Hydroxyethyl Starch (HES)',
    category: 'Colloid',
    tonicity: 'Isotonic',
    contents: ['Starch derivative'],
    uses: ['Hypovolemia'],
    avoids: ['Sepsis', 'Renal injury'],
    tip: 'High risk in kidney patients',
    color: 'slate-500'
  }
];

export const SCENARIOS: Scenario[] = [
  {
    id: 'shock',
    condition: 'Shock / Resuscitation',
    recommendation: ['ns', 'rl'],
    notes: 'Primary goal is volume expansion.'
  },
  {
    id: 'burns_trauma',
    condition: 'Burns / Trauma',
    recommendation: ['rl'],
    notes: 'RL is preferred as it buffers acidosis and mimics plasma.'
  },
  {
    id: 'hyponatremia_mild',
    condition: 'Hyponatremia (Mild/Moderate)',
    recommendation: ['rl', 'ns'],
    notes: 'Infographic indicates RL, though NS is also common. Treat underlying cause.'
  },
  {
    id: 'hyponatremia_severe',
    condition: 'Hyponatremia (Severe)',
    recommendation: ['hyper_saline'],
    notes: 'Use 3% Saline carefully. Monitor electrolytes.'
  },
  {
    id: 'hypernatremia',
    condition: 'Hypernatremia',
    recommendation: ['d5w', 'half_ns'],
    notes: 'Goal is to replace free water deficit.'
  },
  {
    id: 'hypoglycemia',
    condition: 'Hypoglycemia',
    recommendation: ['d10w'],
    notes: 'D10W for emergency glucose.'
  },
  {
    id: 'cerebral_edema',
    condition: 'Cerebral Edema',
    recommendation: ['hyper_saline'],
    notes: '3% Saline acts as a "Brain Saver" by pulling fluid out of cells.'
  },
  {
    id: 'maintenance',
    condition: 'Maintenance Fluids',
    recommendation: ['half_ns'],
    notes: 'Often D5 1/2 NS is used (Dextrose added to 0.45% NS).'
  }
];

export const MEMORY_TRICKS: MemoryTrick[] = [
  {
    title: 'Isotonic',
    description: '"I So Tonic = I Stay" (Stays in blood vessels → NS, RL). Ideal for volume resuscitation.',
    icon: 'anchor'
  },
  {
    title: 'Hypotonic',
    description: '"Hippo cells" → Swell. (0.45%, D5W after metabolism). Water moves INTO the cell.',
    icon: 'expand'
  },
  {
    title: 'Hypertonic',
    description: '"Water leaves cell" → Shrinks. (3%, 5% saline). Water moves OUT of the cell.',
    icon: 'shrink'
  }
];

export const SAFETY_PROTOCOL = [
  'Never give D5W in brain injury (worsens edema)',
  'Hypertonic saline → slow infusion required',
  'Colloids → risk of kidney injury',
  'Monitor electrolytes & urine output',
  'Check osmolarity before giving via peripheral line'
];
