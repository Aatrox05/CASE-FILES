import { Case } from '@/types';
import { EvidenceItem, Suspect, Witness, TimelineEvent, CaseSolution } from '@/types';

// Placeholder data
const EVIDENCE_003: EvidenceItem[] = [
  {
    id: 'EVID-003-001',
    title: 'Medical Records',
    category: 'autopsy-medical',
    format: 'document',
    summary: 'Dr. Price\'s medical records',
    content: 'Medical records...',
    locked: false,
    tags: ['medical', 'dr-price'],
  },
];
const SUSPECTS_003: Suspect[] = [];
const WITNESSES_003: Witness[] = [];
const TIMELINE_003: TimelineEvent[] = [];
const SOLUTION_003: CaseSolution = {
  killerName: 'Unknown',
  killerAliases: ['Unknown'],
  timeline: 'Unknown',
  weapon: 'Unknown',
  weaponAliases: ['Unknown'],
  motive: 'Unknown',
  motiveKeywords: ['unknown'],
  howItHappened: 'Unknown',
  howKeywords: ['unknown'],
  requiredEvidence: ['EVID-003-001'],
  acceptableEvidence: ['EVID-003-001'],
};

export const CASE_003: Case = {
  id: 'case-003',
  number: '003',
  title: 'SHADOW WALKER',
  victim: 'Multiple Victims',
  category: 'medical-mystery',
  difficulty: 4,
  estimatedTime: 110,
  status: 'locked',
  completion: 0,
  synopsis:
    'A serial killer appears to move between cities in impossible timeframes. Every victim is discovered holding the same black feather. Witnesses describe someone who "doesn\'t cast a shadow."',
  objectives: [
    'Profile the killer',
    'Connect all murders',
    'Predict the next victim',
    'Prevent another homicide'
  ],
  unlocks: '004',

  story: 'The Shadow Walker investigation begins with the discovery of the first victim.',
  victimData: {
    name: 'Multiple Victims',
    background: 'Victims connected by the same strange black feather.',
  },
  suspects: SUSPECTS_003,
  witnesses: WITNESSES_003,
  timeline: TIMELINE_003,
  evidence: EVIDENCE_003,
  solution: SOLUTION_003,
  briefing: {
    evidenceCount: EVIDENCE_003.length,
    suspectCount: SUSPECTS_003.length,
    crimeSceneCount: 1,
  },
  ending: {
    headline: 'SHADOW WALKER FILE ARCHIVED.',
    letter: `The impossible route has been mapped, the black feather signature has been logged, and the case can finally leave the active board.

New clearance has been granted for the next investigation.`,
    signedBy: 'Captain Morrison',
    signerTitle: 'Metropolitan Police Department',
  },
  crimeScene: {
    location: 'MULTI-CITY TASK FORCE GRID',
    coordinates: 'CLASSIFIED',
    timestamp: 'ONGOING',
    weather: 'Variable',
    description: 'Linked victim sites connected by the black feather signature.',
    markers: [
      { id: 'SW-1', label: 'FEATHER SIGNATURE', description: 'Recurring object recovered at each scene.', x: 48, y: 42, color: '#f3c06b', urgent: true },
    ],
  },
};
