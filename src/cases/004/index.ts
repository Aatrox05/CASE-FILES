import { Case } from '@/types';
import { EvidenceItem, Suspect, Witness, TimelineEvent, CaseSolution } from '@/types';

const EVIDENCE_004: EvidenceItem[] = [
  {
    id: 'EVID-004-001',
    title: 'Laptop Encrypted',
    category: 'phone-digital',
    format: 'digital',
    summary: 'Ethan Brooks\' encrypted laptop',
    content: 'Encrypted laptop data...',
    locked: true,
    tags: ['digital', 'laptop', 'ethan'],
  },
];
const SUSPECTS_004: Suspect[] = [];
const WITNESSES_004: Witness[] = [];
const TIMELINE_004: TimelineEvent[] = [];
const SOLUTION_004: CaseSolution = {
  killerName: 'Unknown',
  killerAliases: ['Unknown'],
  timeline: 'Unknown',
  weapon: 'Unknown',
  weaponAliases: ['Unknown'],
  motive: 'Unknown',
  motiveKeywords: ['unknown'],
  howItHappened: 'Unknown',
  howKeywords: ['unknown'],
  requiredEvidence: ['EVID-004-001'],
  acceptableEvidence: ['EVID-004-001'],
};

export const CASE_004: Case = {
  id: 'case-004',
  number: '004',
  title: 'THE SILENT ECHO',
  victim: 'Dr. Sarah Chen',
  category: 'cyber-crime',
  difficulty: 5,
  estimatedTime: 120,
  status: 'locked',
  completion: 0,
  synopsis:
    'An underground military communications bunker suddenly stopped responding. When investigators arrived, every room was empty, but radio equipment continued transmitting conversations from the future.',
  objectives: [
    'Investigate the bunker',
    'Analyze the transmissions',
    'Find out what happened',
    'Locate the missing personnel'
  ],
  unlocks: '005',

  story: 'The Silent Echo begins with the bunker going silent.',
  victimData: {
    name: 'Dr. Sarah Chen',
    age: 40,
    occupation: 'Military Communications Engineer',
    background: 'Dr. Chen was the lead engineer at the Site‑B communications bunker.',
  },
  suspects: SUSPECTS_004,
  witnesses: WITNESSES_004,
  timeline: TIMELINE_004,
  evidence: EVIDENCE_004,
  solution: SOLUTION_004,
  briefing: {
    evidenceCount: EVIDENCE_004.length,
    suspectCount: SUSPECTS_004.length,
    crimeSceneCount: 1,
  },
  ending: {
    headline: 'THE SILENT ECHO HAS BEEN CONTAINED.',
    letter: `The bunker transmissions are sealed, the missing records are preserved, and the communications log has been moved to cold storage.

Authorization has been issued for the next case file.`,
    signedBy: 'Captain Morrison',
    signerTitle: 'Metropolitan Police Department',
  },
  crimeScene: {
    location: 'SITE-B COMMUNICATIONS BUNKER',
    coordinates: 'CLASSIFIED',
    timestamp: 'SIGNAL LOSS + 00:43',
    weather: 'Underground facility',
    description: 'Empty communications bunker with active future-dated transmissions.',
    markers: [
      { id: 'SE-1', label: 'TRANSMITTER BANK', description: 'Equipment continued transmitting after evacuation.', x: 40, y: 48, color: '#f3c06b', urgent: true },
    ],
  },
};
