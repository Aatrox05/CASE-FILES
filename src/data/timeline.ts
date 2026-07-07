import { TimelineEvent } from '@/types';

export const TIMELINE: TimelineEvent[] = [
  // --- BACKGROUND & PLANNING ---
  {
    id: 'TL-001',
    time: 'January 2021',
    date: 'January 2021',
    description: 'Sophie Hargrove grants digital signature authority to Marcus Hargrove. Embezzlement begins.',
    isTrue: true,
    sourceEvidence: ['DOC-008', 'FIN-003'],
    category: 'suspect'
  },
  {
    id: 'TL-002',
    time: 'September 2',
    date: 'Sep 2, 2024',
    description: 'Marcus Hargrove withdraws $50,000 cash. Daniel Voss purchases a burner phone.',
    isTrue: true,
    sourceEvidence: ['FIN-004', 'DIG-004'],
    category: 'suspect'
  },
  {
    id: 'TL-003',
    time: 'September 3-12',
    date: 'Sep 3-12, 2024',
    description: 'Daniel Voss makes 5 structured cash deposits totaling $47,500.',
    isTrue: true,
    sourceEvidence: ['FIN-005'],
    category: 'suspect'
  },
  {
    id: 'TL-004',
    time: 'September 10',
    date: 'Sep 10, 2024',
    description: 'Family dinner at Whitmore residence. James Whitmore handles the .38 revolver, leaving fingerprints.',
    isTrue: true,
    sourceEvidence: ['DOC-007', 'FOR-002'],
    category: 'evidence'
  },
  {
    id: 'TL-005',
    time: 'September 12',
    date: 'Sep 12, 2024',
    description: 'Adrian confirms $3.2M embezzlement in WhatsApp to Lisa Pham.',
    isTrue: true,
    sourceEvidence: ['DIG-005'],
    category: 'victim'
  },
  
  // --- DAY OF MURDER (SEPT 17) ---
  {
    id: 'TL-006',
    time: '12:00 PM',
    date: 'Sep 17, 2024',
    description: 'Daniel Voss visits Hargrove & Associates office.',
    isTrue: true,
    sourceEvidence: ['DIG-011'],
    relatedPerson: 'Daniel Voss',
    category: 'suspect'
  },
  {
    id: 'TL-007',
    time: '2:30 PM',
    date: 'Sep 17, 2024',
    description: 'Daniel Voss drives past Whitmore residence (reconnaissance).',
    isTrue: true,
    sourceEvidence: ['DIG-011'],
    relatedPerson: 'Daniel Voss',
    category: 'suspect'
  },
  {
    id: 'TL-008',
    time: '5:55 PM',
    date: 'Sep 17, 2024',
    description: 'James Whitmore arrives at 742 Elderwood.',
    isTrue: true,
    sourceEvidence: ['SEC-001', 'DIG-003'],
    relatedPerson: 'James Whitmore',
    category: 'suspect'
  },
  {
    id: 'TL-009',
    time: '6:55 PM',
    date: 'Sep 17, 2024',
    description: 'Elena Whitmore departs for dinner at Ristorante Bella.',
    isTrue: true,
    sourceEvidence: ['SEC-005', 'MISC-008'],
    relatedPerson: 'Elena Whitmore',
    category: 'suspect'
  },
  {
    id: 'TL-010',
    time: '7:15 PM',
    date: 'Sep 17, 2024',
    description: 'Daniel Voss withdraws cash at ATM wearing charcoal wool blazer.',
    isTrue: true,
    sourceEvidence: ['SEC-004'],
    relatedPerson: 'Daniel Voss',
    category: 'suspect'
  },
  {
    id: 'TL-011',
    time: '8:12 PM',
    date: 'Sep 17, 2024',
    description: 'James Whitmore departs 742 Elderwood via back door.',
    isTrue: true,
    sourceEvidence: ['SEC-001', 'DIG-003', 'SEC-002'],
    relatedPerson: 'James Whitmore',
    category: 'suspect'
  },
  {
    id: 'TL-012',
    time: '8:15 PM',
    date: 'Sep 17, 2024',
    description: 'Daniel Voss parks rental car on Maple Street, leaves primary phone in car.',
    isTrue: true,
    sourceEvidence: ['SEC-003', 'DIG-011'],
    relatedPerson: 'Daniel Voss',
    category: 'suspect'
  },
  {
    id: 'TL-013',
    time: '8:30 PM',
    date: 'Sep 17, 2024',
    description: 'Adrian Whitmore disables the home security system using Master PIN.',
    isTrue: true,
    sourceEvidence: ['SEC-001'],
    relatedPerson: 'Adrian Whitmore',
    category: 'victim'
  },
  {
    id: 'TL-014',
    time: '8:40 PM',
    date: 'Sep 17, 2024',
    description: 'Daniel Voss approaches Whitmore house via back alley, enters unlocked patio door.',
    isTrue: true,
    sourceEvidence: ['FOR-004', 'MISC-004'],
    relatedPerson: 'Daniel Voss',
    category: 'suspect'
  },
  {
    id: 'TL-015',
    time: '8:50 PM',
    date: 'Sep 17, 2024',
    description: 'Adrian calls Lisa Pham. Confirms SEC submission for Monday.',
    isTrue: true,
    sourceEvidence: ['DIG-001', 'DIG-005'],
    relatedPerson: 'Adrian Whitmore',
    category: 'victim'
  },
  {
    id: 'TL-016',
    time: '9:15 PM',
    date: 'Sep 17, 2024',
    description: 'Neighbor hears a single "pop" sound. ★ ACTUAL TIME OF MURDER ★',
    isTrue: true,
    sourceEvidence: ['DOC-011', 'MED-003'],
    category: 'evidence'
  },
  {
    id: 'TL-017',
    time: '9:15 - 9:30 PM',
    date: 'Sep 17, 2024',
    description: 'Voss stages the scene: breaks window from inside, ransacks desk, wipes trigger, takes laptop.',
    isTrue: true,
    sourceEvidence: ['FOR-005', 'FOR-008', 'FOR-001'],
    relatedPerson: 'Daniel Voss',
    category: 'suspect'
  },
  {
    id: 'TL-018',
    time: '9:20 PM',
    date: 'Sep 17, 2024',
    description: 'Voss manually turns thermostat up to 82°F to delay body cooling.',
    isTrue: true,
    sourceEvidence: ['MISC-003'],
    relatedPerson: 'Daniel Voss',
    category: 'suspect'
  },
  {
    id: 'TL-019',
    time: '9:35 PM',
    date: 'Sep 17, 2024',
    description: 'Voss calls Hargrove from burner phone to confirm hit.',
    isTrue: true,
    sourceEvidence: ['DIG-004', 'MISC-005'],
    relatedPerson: 'Daniel Voss',
    category: 'suspect'
  },
  {
    id: 'TL-020',
    time: '9:40 PM',
    date: 'Sep 17, 2024',
    description: 'Voss drives away from Maple Street.',
    isTrue: true,
    sourceEvidence: ['DIG-011'],
    relatedPerson: 'Daniel Voss',
    category: 'suspect'
  },
  {
    id: 'TL-021',
    time: '9:43 PM',
    date: 'Sep 17, 2024',
    description: 'Elena Whitmore arrives home and parks in garage.',
    isTrue: true,
    sourceEvidence: ['SEC-005'],
    relatedPerson: 'Elena Whitmore',
    category: 'suspect'
  },
  {
    id: 'TL-022',
    time: '10:15 PM',
    date: 'Sep 17, 2024',
    description: 'Elena searches "how time of death is determined" on iPad.',
    isTrue: true,
    sourceEvidence: ['DIG-010'],
    relatedPerson: 'Elena Whitmore',
    category: 'suspect'
  },
  {
    id: 'TL-023',
    time: '10:30 PM',
    date: 'Sep 17, 2024',
    description: 'Elena opens office safe using combination and steals the will.',
    isTrue: true,
    sourceEvidence: ['FOR-009'],
    relatedPerson: 'Elena Whitmore',
    category: 'suspect'
  },
  {
    id: 'TL-024',
    time: '11:30 PM',
    date: 'Sep 17, 2024',
    description: '★ FALSE TIMELINE ★ "Robert Chen" claims to see fleeing suspect.',
    isTrue: false,
    sourceEvidence: ['DOC-010'],
    category: 'witness'
  },
  {
    id: 'TL-025',
    time: '11:40 PM',
    date: 'Sep 17, 2024',
    description: '★ FALSE TIMELINE ★ Elena claims this is when she arrived home.',
    isTrue: false,
    sourceEvidence: ['DOC-001', 'SEC-005'],
    relatedPerson: 'Elena Whitmore',
    category: 'suspect'
  },
  {
    id: 'TL-026',
    time: '11:40 PM',
    date: 'Sep 17, 2024',
    description: 'Elena calls her divorce attorney (Nathan Cross).',
    isTrue: true,
    sourceEvidence: ['DIG-002', 'DIG-006'],
    relatedPerson: 'Elena Whitmore',
    category: 'suspect'
  },
  {
    id: 'TL-027',
    time: '11:47 PM',
    date: 'Sep 17, 2024',
    description: 'Elena calls 911.',
    isTrue: true,
    sourceEvidence: ['DIG-002', 'DOC-001'],
    relatedPerson: 'Elena Whitmore',
    category: 'suspect'
  }
];
