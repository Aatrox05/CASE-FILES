import { Case } from '@/types';
import { EvidenceItem, Suspect, Witness, TimelineEvent, CaseSolution } from '@/types';

const EVIDENCE_006: EvidenceItem[] = [
  {
    id: 'EVID-006-001',
    title: 'The Raven Protocol File',
    category: 'documents',
    format: 'document',
    summary: 'Secret organization file',
    content: 'Raven Protocol details...',
    locked: true,
    tags: ['conspiracy', 'raven'],
  },
];
const SUSPECTS_006: Suspect[] = [];
const WITNESSES_006: Witness[] = [];
const TIMELINE_006: TimelineEvent[] = [];
const SOLUTION_006: CaseSolution = {
  killerName: 'Unknown',
  killerAliases: ['Unknown'],
  timeline: 'Unknown',
  weapon: 'Unknown',
  weaponAliases: ['Unknown'],
  motive: 'Unknown',
  motiveKeywords: ['unknown'],
  howItHappened: 'Unknown',
  howKeywords: ['unknown'],
  requiredEvidence: ['EVID-006-001'],
  acceptableEvidence: ['EVID-006-001'],
};

export const CASE_006: Case = {
  id: 'case-006',
  number: '006',
  title: 'VOID PROTOCOL',
  victim: 'Multiple Victims',
  category: 'conspiracy',
  difficulty: 5,
  estimatedTime: 150,
  status: 'locked',
  completion: 0,
  synopsis:
    'The government\'s most secret intelligence protocol has activated itself. Every detective assigned to the case has vanished. Investigation files appear to rewrite themselves whenever accessed.',
  objectives: [
    'Identify the mastermind',
    'Reveal the conspiracy',
    'Close Season One'
  ],

  story: 'The Void Protocol is the final investigation of Season 1.',
  victimData: {
    name: 'Multiple Victims',
    background: 'Victims from all previous cases connected through the Void Protocol.',
  },
  suspects: SUSPECTS_006,
  witnesses: WITNESSES_006,
  timeline: TIMELINE_006,
  evidence: EVIDENCE_006,
  solution: SOLUTION_006,
  briefing: {
    evidenceCount: EVIDENCE_006.length,
    suspectCount: SUSPECTS_006.length,
    crimeSceneCount: 1,
  },
  ending: {
    headline: 'VOID PROTOCOL CLOSED.',
    letter: `Season One is closed. The disappearing files, the rewritten reports, and the final protocol chain have all been preserved.

No further case files are currently authorized.`,
    signedBy: 'Captain Morrison',
    signerTitle: 'Metropolitan Police Department',
  },
  crimeScene: {
    location: 'VOID PROTOCOL ARCHIVE',
    coordinates: 'REDACTED',
    timestamp: 'FINAL ACCESS WINDOW',
    weather: 'Digital environment',
    description: 'Classified intelligence archive where protocol records rewrite on access.',
    markers: [
      { id: 'VP-1', label: 'PROTOCOL FILE', description: 'Primary case record for the Season One conspiracy.', x: 50, y: 50, color: '#f3c06b', urgent: true },
    ],
  },
};
