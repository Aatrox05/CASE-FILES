import { Witness } from '@/types';

export const WITNESSES: Witness[] = [
  {
    id: 'WIT-001',
    name: 'Elena Whitmore',
    role: 'Wife of Victim',
    relationship: 'Spouse',
    statement: 'I went to dinner at Ristorante Bella by myself around 7:00 PM. I needed some space. It was raining when I got back around 11:40 PM, so I went straight upstairs to change into dry, comfortable clothes. When I came downstairs, the house felt drafty. I went into Adrian\'s office and saw the broken window. Then I saw him slumped over the desk. I screamed, called my friend Nathan because I was panicking, and then called 911 immediately.',
    isFabricated: false,
    containsLies: true,
    lies: [
      'It was not raining (see Weather Report MISC-001)',
      'She arrived at 9:43 PM, not 11:40 PM (see Garage Log SEC-005)',
      'She did not call 911 immediately (waited over 2 hours)'
    ],
    keyInfo: [
      'Confirms she was at Ristorante Bella (which is true)',
      'Provides a fake reason for changing clothes (to hide GSR/blood? Or just a dumb lie?)',
      'Establishes the false 11:40 PM timeline'
    ],
    statementDate: 'September 18, 2024 - 00:45 AM',
    tags: ['elena', 'wife', 'lies', 'timeline']
  },
  {
    id: 'WIT-002',
    name: 'James Whitmore',
    role: 'Brother of Victim',
    relationship: 'Brother',
    statement: 'Yeah, I went over there. So what? Adrian asked me to come over to get some of Dad\'s old files. I got there around 6. We argued. We always argue. I was mad about how the estate was split. But I didn\'t shoot him. I grabbed the files I needed and walked out the back door around 8:00 or 8:15. I was pissed, so I went straight to Pete\'s Bar and got drunk. I was there until they kicked me out at closing.',
    isFabricated: false,
    containsLies: false,
    keyInfo: [
      'Admits to being at the house',
      'Admits to arguing',
      'Confirms he left around 8:15 PM (verified by GPS)',
      'Provides his alibi for Pete\'s Bar'
    ],
    statementDate: 'September 18, 2024 - 02:30 AM',
    tags: ['james', 'brother', 'alibi']
  },
  {
    id: 'WIT-003',
    name: 'Marcus Hargrove',
    role: 'Senior Partner, H&A',
    relationship: 'Client / Boss',
    statement: 'Adrian Whitmore\'s death is a tragic loss. He was a brilliant accountant and a good friend to our firm. I was in my office all evening, working on a major merger. I didn\'t leave until after 10 PM. As for his audit of our trust accounts, everything was routine. There were no "irregularities," and if he thought he found something, he was mistaken. I had no reason to wish him harm.',
    isFabricated: false,
    containsLies: true,
    lies: [
      'The audit was not routine, and there were massive irregularities',
      'He had every reason to wish him harm (motive)'
    ],
    keyInfo: [
      'Establishes his physical alibi (in office until 10 PM)',
      'Denies the embezzlement (which is proven by FIN-003)'
    ],
    statementDate: 'September 18, 2024 - 09:00 AM',
    tags: ['hargrove', 'alibi', 'denial']
  },
  {
    id: 'WIT-004',
    name: 'Dr. Lisa Pham',
    role: 'Business Partner',
    relationship: 'Partner at Whitmore & Pham',
    statement: 'Adrian was terrified. He wouldn\'t tell me everything, but he said he found a multi-million dollar embezzlement scheme at Hargrove & Associates. He said Marcus Hargrove was using his own daughter, Sophie, to sign off on the fraudulent transfers. He was going to turn over all the evidence to the SEC on Monday morning. He called me at 8:50 PM on Sunday night to confirm our plan. He sounded nervous but resolute. That was the last time I spoke to him.',
    isFabricated: false,
    containsLies: false,
    keyInfo: [
      'Provides the exact motive (embezzlement, SEC, protecting Sophie)',
      'Confirms Adrian was alive at 8:50 PM',
      'Confirms Adrian had the evidence backed up'
    ],
    statementDate: 'September 18, 2024 - 10:30 AM',
    tags: ['pham', 'motive', 'sec', 'hargrove']
  },
  {
    id: 'WIT-005',
    name: 'Daniel Voss',
    role: 'Private Investigator',
    relationship: 'None admitted',
    statement: 'I don\'t know Adrian Whitmore. I\'ve never met the man. I\'m a private investigator. I was working a domestic surveillance case downtown on the night of the 17th. Yes, I do contract work for Hargrove & Associates sometimes, but I wasn\'t working for them that night. You have no proof I was anywhere near Elderwood Drive. I know my rights, and I\'m not saying anything else without my lawyer.',
    isFabricated: false,
    containsLies: true,
    lies: [
      'He knew Adrian and was investigating him',
      'He was at Elderwood Drive (proven by GPS, CCTV, and DNA)',
      'He was working for Hargrove (proven by burner phone)'
    ],
    keyInfo: [
      'Lawyered up immediately (ex-cop knows the drill)',
      'Denies everything'
    ],
    statementDate: 'October 3, 2024 (Following arrest)',
    tags: ['voss', 'denial', 'killer']
  },
  {
    id: 'WIT-006',
    name: 'Robert Chen',
    role: 'Neighbor (Fabricated)',
    relationship: 'None',
    statement: 'Around 11:30 PM, I was looking out my front window. I saw a man running away from the Whitmore house. He was wearing a dark hoodie and carrying a silver laptop. He ran down the street and got into a dark-colored sedan, then sped off.',
    isFabricated: true,
    containsLies: true,
    lies: [
      'The entire statement is a fabrication',
      'Robert Chen does not exist'
    ],
    keyInfo: [
      'Designed to set the Time of Death at 11:30 PM',
      'Designed to support the "burglary" theory (stealing laptop)',
      'Mailed in by the killer (Voss)'
    ],
    statementDate: 'September 18, 2024',
    tags: ['chen', 'fabricated', 'false-timeline']
  },
  {
    id: 'WIT-007',
    name: 'Martha Patterson',
    role: 'Next-door Neighbor',
    relationship: 'Neighbor',
    statement: 'I didn\'t hear anything at 11:30. I was asleep. But around 9:15 PM, I heard a sharp "pop" sound from the Whitmore house. It sounded like a heavy book dropping or a car backfiring. I looked out the window, but their house was completely dark except for the light in Adrian\'s office. And no, there is no Robert Chen on this street. The Millers live at 749.',
    isFabricated: false,
    containsLies: false,
    keyInfo: [
      'Pins the exact time of the gunshot: 9:15 PM',
      'Proves Robert Chen is fake',
      'House was dark except for the office (Adrian was working alone)'
    ],
    statementDate: 'September 18, 2024',
    tags: ['patterson', 'timeline', 'gunshot']
  },
  {
    id: 'WIT-008',
    name: 'Maria Santos',
    role: 'Housekeeper',
    relationship: 'Employee',
    statement: 'I clean for them on Mondays, Wednesdays, and Fridays. Mrs. Whitmore hates carrying her keys when she walks the dog, so she always makes me leave the back patio door unlocked when I leave. Mr. Whitmore hated it, but she insisted. Also, they have a safe in the office closet, but I don\'t know the code.',
    isFabricated: false,
    containsLies: false,
    keyInfo: [
      'Explains how Voss got in without forced entry (back door habitually unlocked)',
      'Confirms the existence of the safe'
    ],
    statementDate: 'September 18, 2024',
    tags: ['santos', 'back-door', 'safe']
  },
  {
    id: 'WIT-009',
    name: 'Nathan Cross',
    role: 'Divorce Attorney',
    relationship: 'Elena\'s Lawyer',
    statement: 'Elena called me in a panic at 11:40 PM. She was hysterical. She said she found Adrian dead. I told her to hang up and call 911 immediately, and to not touch anything in the house. As her attorney, I can confirm she was consulting with me about a potential divorce, but no papers had been filed yet.',
    isFabricated: false,
    containsLies: false,
    keyInfo: [
      'Confirms Elena called him before 911',
      'Confirms she was seeking a divorce',
      'Shows he gave her standard, legal advice (don\'t touch anything) which she ignored'
    ],
    statementDate: 'September 19, 2024',
    tags: ['cross', 'elena', 'divorce']
  },
  {
    id: 'WIT-010',
    name: 'Sophie Hargrove',
    role: 'Junior Partner, H&A',
    relationship: 'Marcus\'s Daughter',
    statement: 'I am completely shocked by Adrian\'s death. He was always very kind to me. I don\'t know anything about any financial irregularities. My father handles the high-level trust accounting. I just sign the routine disbursement authorizations when he asks me to. He said it was just standard procedure for junior partners to handle the day-to-day sign-offs.',
    isFabricated: false,
    containsLies: false,
    keyInfo: [
      'Confirms she signed the documents',
      'Demonstrates her ignorance of the crime (she was used by her father)'
    ],
    statementDate: 'September 20, 2024',
    tags: ['sophie', 'embezzlement', 'pawn']
  }
];
