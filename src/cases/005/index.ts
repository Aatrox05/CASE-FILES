import { Case } from '@/types';
import { EvidenceItem, Suspect, Witness, TimelineEvent, CaseSolution } from '@/types';

const EVIDENCE_005: EvidenceItem[] = [
  {
    id: 'EVID-005-001',
    title: 'Old Police Report',
    category: 'documents',
    format: 'document',
    summary: '20-year-old police report',
    content: 'Old police report...',
    locked: false,
    tags: ['cold-case', 'police'],
  },
];
const SUSPECTS_005: Suspect[] = [];
const WITNESSES_005: Witness[] = [];
const TIMELINE_005: TimelineEvent[] = [];
const SOLUTION_005: CaseSolution = {
  killerName: 'Unknown',
  killerAliases: ['Unknown'],
  timeline: 'Unknown',
  weapon: 'Unknown',
  weaponAliases: ['Unknown'],
  motive: 'Unknown',
  motiveKeywords: ['unknown'],
  howItHappened: 'Unknown',
  howKeywords: ['unknown'],
  requiredEvidence: ['EVID-005-001'],
  acceptableEvidence: ['EVID-005-001'],
};

export const CASE_005: Case = {
  id: 'case-005',
  number: '005',
  title: 'SITE-B BREACH',
  victim: 'Multiple Victims',
  category: 'cold-case',
  difficulty: 5,
  estimatedTime: 120,
  status: 'locked',
  completion: 0,
  synopsis:
    'A classified biological research facility suffered a catastrophic containment failure. Security footage was erased, automated defenses remain active, and the only survivor refuses to explain what escaped.',
  objectives: [
    'Investigate Site‑B',
    'Find out what happened',
    'Locate the missing research',
    'Contain the breach'
  ],
  unlocks: '006',

  story: 'The Site‑B Breach investigation begins with the containment failure alert.',
  victimData: {
    name: 'Multiple Victims',
    background: 'Personnel at the Site‑B research facility.',
  },
  suspects: SUSPECTS_005,
  witnesses: WITNESSES_005,
  timeline: TIMELINE_005,
  evidence: EVIDENCE_005,
  solution: SOLUTION_005,
  briefing: {
    evidenceCount: EVIDENCE_005.length,
    suspectCount: SUSPECTS_005.length,
    crimeSceneCount: 1,
  },
  ending: {
    headline: 'SITE-B BREACH REPORT FINALIZED.',
    letter: `Containment failures have a way of making everyone shout over the evidence. You did the quieter work and found the sequence that mattered.

The final protocol file has been released to your archive terminal.`,
    signedBy: 'Captain Morrison',
    signerTitle: 'Metropolitan Police Department',
  },
  crimeScene: {
    location: 'SITE-B RESEARCH FACILITY',
    coordinates: 'CLASSIFIED',
    timestamp: 'CONTAINMENT FAILURE + 01:12',
    weather: 'Interior lockdown',
    description: 'Biological research facility after a catastrophic containment failure.',
    markers: [
      { id: 'SB-1', label: 'CONTAINMENT DOOR', description: 'Automated defenses remain active around the breached lab.', x: 52, y: 46, color: '#f3c06b', urgent: true },
    ],
  },
};
