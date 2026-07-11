import { Case } from '@/types';
import { EvidenceItem, Suspect, Witness, TimelineEvent, CaseSolution } from '@/types';

const EVIDENCE_002: EvidenceItem[] = [
  {
    id: 'EVID-002-001',
    title: 'Broadcast Recording',
    category: 'phone-digital',
    format: 'audio',
    summary: 'Final broadcast of Ethan Graves containing a suspicious timestamp discrepancy',
    content: 'Audio recording of Ethan Graves\' final broadcast. Metadata indicates the segment was exported before the alleged live transmission.',
    locked: false,
    tags: ['audio', 'broadcast', 'ethan'],
  },
];

// Placeholder suspects for Case 002
const SUSPECTS_002: Suspect[] = [
  {
    id: 'SUS-002-001',
    name: 'John Producer',
    age: 50,
    occupation: 'Radio Producer',
    relationship: 'Worked closely with Claire',
    background: 'John was Claire\'s producer for 5 years...',
    alibi: 'Claims he was at the station office',
    alibiVerified: true,
    connections: [],
    redHerring: 'Suspicious behavior after the broadcast',
    realRole: 'Witness',
    isKiller: false,
    isCoConspirator: false,
    keyDetails: [],
    suspicionLevel: 'medium',
  },
];

// Placeholder witnesses for Case 002
const WITNESSES_002: Witness[] = [
  {
    id: 'WIT-002-001',
    name: 'Night Guard',
    role: 'Security',
    relationship: 'Station Security',
    statement: 'I didn\'t see anything unusual...',
    isFabricated: false,
    containsLies: true,
    keyInfo: ['Heard noises at 2 AM'],
    statementDate: '2024-01-01',
    tags: ['security', 'witness'],
  },
];

// Placeholder timeline for Case 002
const TIMELINE_002: TimelineEvent[] = [
  {
    id: 'TL-002-001',
    time: '20:00',
    date: '2024-01-01',
    description: 'Claire starts her live broadcast',
    isTrue: true,
    sourceEvidence: ['EVID-002-001'],
    category: 'victim',
  },
];

const SOLUTION_002: CaseSolution = {
  killerName: 'Sarah Quinn',
  killerAliases: ['Sarah Quinn', 'Sarah', 'Quinn', 'cleaning supervisor'],
  timeline: 'before 11:58 PM',
  weapon: 'Delayed neurotoxin in a wooden coffee stirrer',
  weaponAliases: ['neurotoxin', 'poison', 'coffee stirrer', 'wooden stirrer'],
  motive: 'Revenge for Ethan exposing corruption that led to her husband being falsely blamed and taking his own life.',
  motiveKeywords: ['revenge', 'husband', 'falsely blamed', 'suicide', 'corruption'],
  howItHappened: 'Sarah planted a poisoned coffee stirrer, the broadcast was pre-recorded, and the studio door auto-locked during scheduled playback.',
  howKeywords: ['poison', 'stirrer', 'pre-recorded', 'auto-locked', 'coffee'],
  requiredEvidence: ['EVID-002-001'],
  acceptableEvidence: ['EVID-002-001'],
};

export const CASE_002: Case = {
  id: 'case-002',
  number: '002',
  title: 'THE LAST BROADCAST',
  victim: 'Ethan Graves',
  category: 'investigative-journalism',
  difficulty: 5,
  estimatedTime: 150,
  status: 'locked',
  completion: 0,
  synopsis:
    'At 11:58 PM, radio journalist Ethan Graves signed off with a warning, then Studio 9 went silent. Police found the door locked, the mic live, the coffee warm, and no weapon in sight.',
  objectives: [
    'Recover the final broadcast',
    'Verify whether the show was live',
    'Analyze the coffee and studio lock',
    'Identify who planted the false clues',
    'Name Ethan Graves\' killer'
  ],
  unlocks: '003',

  story: 'The Last Broadcast begins after listeners hear Ethan Graves finish his final show. Five seconds later, there is only silence.',
  victimData: {
    name: 'Ethan Graves',
    age: 48,
    occupation: 'Radio Journalist',
    background:
      'Ethan was a relentless radio journalist whose old corruption expose ruined lives the official record never corrected.',
  },
  suspects: SUSPECTS_002,
  witnesses: WITNESSES_002,
  timeline: TIMELINE_002,
  evidence: EVIDENCE_002,
  solution: SOLUTION_002,
  briefing: {
    evidenceCount: EVIDENCE_002.length,
    suspectCount: SUSPECTS_002.length,
    crimeSceneCount: 1,
  },
  ending: {
    headline: 'CASE CLOSED',
    letter: `To Detective Cupcake,

So...

You really solved it.

I won't lie.I was expecting at least one panicked message saying, "Aatrox, I have absolutely no idea what's going on." But nope. You figured it out all by yourself.

I don't know whether I should be proud... or slightly worried that you're becoming too good at this.

Watching you connect the clues and slowly piece everything together was honestly my favorite part. Even when you went down a few completely wrong paths, you somehow found your way back. I guess that's what makes a good detective.

I'm proud of you.

Seriously.

You earned this win.

Now do me one favor take a break before you start treating every little thing around you like evidence. The waiter forgetting your ketchup isn't part of a criminal conspiracy... probably.

Anyway, thanks for playing along and making this so much fun for me. Seeing you solve the case was worth all the time spent putting it together.

Just don't get too comfortable.

I already have a few more impossible cases waiting for my favorite detective.

See you on the next one.

— Captain Aatrox

P.S. Keep your phone close... not because of another case (okay, maybe a little), but because I like having an excuse to message my favorite detective. ❤️`,
    signedBy: '',
    signerTitle: '',
  },
  crimeScene: {
    location: 'STUDIO 9, MIDNIGHT FM',
    coordinates: '40.7580 N, 73.9855 W',
    timestamp: '11:58 PM',
    weather: 'Indoor scene / transmitter room active',
    description: 'Locked radio studio with a live microphone, warm coffee, and a scheduled playback system.',
    markers: [
      { id: 'S9-1', label: 'LIVE MICROPHONE', description: 'Mic remained open after the final words aired.', x: 34, y: 42, color: '#f3c06b' },
      { id: 'S9-2', label: 'COFFEE MUG', description: 'Warm coffee on the console; stirrer residue requires testing.', x: 57, y: 52, color: '#f3c06b', urgent: true },
      { id: 'S9-3', label: 'AUTO-LOCK DOOR', description: 'Door lock engaged by scheduled studio automation.', x: 76, y: 30, color: '#606060' },
    ],
  },
};
