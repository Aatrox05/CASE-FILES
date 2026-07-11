import { Suspect } from '@/types';
import { EASTER_EGGS } from '@/data/config';

export const SUSPECTS: Suspect[] = [
  {
    id: 'SUS-001',
    name: 'Elena Whitmore',
    age: 48,
    occupation: 'Gallery Owner / Socialite',
    relationship: 'Wife of Victim',
    background: 'Married Adrian Whitmore 8 years ago (second marriage for both). Elena runs a high-end art gallery downtown that has struggled financially. Before the gallery, she worked in public relations. Met Adrian at a charity gala.',
    alibi: 'Claims to have been at Ristorante Bella alone from 7:00 PM to 9:30 PM, then drove home, arriving at 11:40 PM. Found the body and called 911 at 11:47 PM.',
    alibiVerified: false, // Partially verified (dinner is true, arrival time is a lie)
    connections: [
      { suspectId: 'SUS-009', relationship: 'Client / Friend', details: 'Nathan Cross is her divorce attorney.' },
      { suspectId: 'SUS-004', relationship: 'Former College Classmate', details: 'Attended State University together in the mid-90s.' }
    ],
    redHerring: 'She stands to gain $2M from life insurance and hid a secret savings account preparing for divorce.',
    realRole: 'Found the body early, panicked about the will leaving everything to James, and spent 2 hours tampering with evidence (safe/will) before calling 911. Guilty of obstruction, but innocent of murder.',
    isKiller: false,
    isCoConspirator: false,
    keyDetails: [
      'Lied about arrival time (Security log proves 9:43 PM)',
      'Lied about weather ("came in from rain")',
      'Searched "time of death determination" at 10:15 PM',
      'Knew safe combination (1402)',
      'Had an active divorce consultation'
    ],
    suspicionLevel: 'high'
  },
  {
    id: 'SUS-002',
    name: 'James Whitmore',
    age: 49,
    occupation: 'Mechanic / Small Business Owner',
    relationship: 'Brother of Victim',
    background: 'Adrian\'s younger brother. Their father died 6 months ago, leaving the entire estate ($1.5M) to Adrian and only minor sentimental items to James. James has struggled with debt and recently opened an auto repair shop that is failing.',
    alibi: 'Visited Adrian from ~6:00 PM to 8:00 PM. Argued, took some documents, and left. Claims he went straight to Pete\'s Bar on Main Street and stayed until closing.',
    alibiVerified: true,
    connections: [
      { suspectId: 'SUS-001', relationship: 'Sister-in-law', details: 'Mutual dislike.' }
    ],
    redHerring: 'His fingerprints are on the murder weapon. He was angry about the inheritance and admits to arguing with Adrian the night of the murder.',
    realRole: 'Innocent brother. Was angry but didn\'t kill him. His prints on the gun are from a family dinner a week earlier.',
    isKiller: false,
    isCoConspirator: false,
    keyDetails: [
      'Fingerprints on gun are 5-9 days old (FOR-002)',
      'GPS and cell towers confirm he left at 8:12 PM',
      'Solid alibi at Pete\'s Bar during the actual murder time (9:15 PM)',
      'Took documents, not the laptop'
    ],
    suspicionLevel: 'high'
  },
  {
    id: 'SUS-003',
    name: 'Marcus Hargrove',
    age: 61,
    occupation: 'Senior Partner, Hargrove & Associates',
    relationship: 'Client of Victim',
    background: 'Founding partner of a prestigious corporate law firm. Extremely wealthy and politically connected. Known for aggressive tactics and fiercely protecting his firm\'s reputation and his daughter, Sophie.',
    alibi: 'Working late in his office (Suite 400, 200 Financial Plaza) from 1:30 PM until 10:15 PM.',
    alibiVerified: true, // Physically verified
    connections: [
      { suspectId: 'SUS-005', relationship: 'Father', details: 'Fiercely protective of Sophie.' },
      { suspectId: 'SUS-004', relationship: 'Employer', details: 'Regularly hires Voss for "dirty work."' }
    ],
    redHerring: 'He has an ironclad physical alibi for the time of the murder.',
    realRole: 'The mastermind. Orchestrated the $3.2M embezzlement using his daughter as a blind signatory. When Adrian found out, Hargrove hired Voss to kill Adrian and recover the evidence.',
    isKiller: false,
    isCoConspirator: true,
    keyDetails: [
      'Withdrew $50,000 cash 15 days before murder',
      'Called Voss\'s burner phone multiple times on murder day',
      'Building access log confirms he was in the office',
      'Motive: Protect his daughter from criminal liability for his own embezzlement'
    ],
    suspicionLevel: 'medium'
  },
  {
    id: 'SUS-004',
    name: 'Daniel Voss',
    age: 48,
    occupation: 'Private Investigator',
    relationship: 'Hired Gun',
    photo: '/assets/images/suspects/voss.png',
    background: 'Former police officer (resigned under pressure in 2005). Now runs a PI firm. Often does unsavory surveillance and intimidation work for high-end law firms, primarily Hargrove & Associates. Went to college with Elena Whitmore.',
    alibi: 'None provided initially. Claims he was working a different case downtown.',
    alibiVerified: false,
    connections: [
      { suspectId: 'SUS-003', relationship: 'Client', details: 'Hired by Hargrove.' },
      { suspectId: 'SUS-001', relationship: 'College Friend', details: 'Pictured together in 1996 yearbook.' }
    ],
    redHerring: 'His college connection to Elena makes it look like she might have hired him to kill her husband.',
    realRole: 'The actual killer. Hired by Hargrove. Broke in, shot Adrian, staged the burglary, and took the laptop (but missed the USB drive in the desk and the safe).',
    isKiller: true,
    isCoConspirator: true,
    keyDetails: [
      'Deposited $47,500 in structured cash shortly after Hargrove withdrew $50k',
      'Rented hotel and car near crime scene',
      'Burner phone pinged at crime scene at 9:35 PM',
      'DNA found on exterior glass fragment',
      'Shoe prints (Size 11 Nike) match his',
      'Wore charcoal wool blazer seen on ATM camera, matching fibers at scene',
      'Turned thermostat up to mess with TOD estimation (ex-cop knowledge)'
    ],
    suspicionLevel: 'medium' // Becomes 'high' as evidence mounts
  },
  {
    id: 'SUS-005',
    name: 'Sophie Hargrove',
    age: 28,
    occupation: 'Junior Partner, Hargrove & Associates',
    relationship: 'Client Associate',
    background: 'Marcus Hargrove\'s daughter. Recently promoted to Junior Partner. Ambitious but inexperienced. Signed numerous financial authorizations at her father\'s behest without fully reviewing them.',
    alibi: 'At a charity gala downtown with 200+ attendees from 7:00 PM to midnight.',
    alibiVerified: true,
    connections: [
      { suspectId: 'SUS-003', relationship: 'Daughter', details: 'Looks up to her father completely.' }
    ],
    redHerring: 'Her digital signature is on all the fraudulent transfers, making her look like the embezzler.',
    realRole: 'An unknowing pawn. Marcus used her signature authority to move the money, setting her up to take the fall if caught. This is why Marcus had to kill Adrian — to protect her.',
    isKiller: false,
    isCoConspirator: false,
    keyDetails: [
      'Signed authorization for digital signature use in Jan 2021',
      'Adrian believed she was innocent ("S.H. DOESN\'T KNOW" sticky note)',
      'Complete alibi for the murder'
    ],
    suspicionLevel: 'low'
  },
  {
    id: 'SUS-006',
    name: 'Dr. Lisa Pham',
    age: 50,
    occupation: 'Forensic Accountant',
    relationship: 'Business Partner',
    background: 'Co-founder of Whitmore & Pham Consulting. Sharp, detail-oriented, and fiercely ethical. Worked closely with Adrian for 15 years.',
    alibi: 'At home reading. No external verification, but received Adrian\'s last phone call at 8:50 PM.',
    alibiVerified: false,
    connections: [],
    redHerring: 'As a partner, she inherits the full business upon his death due to a buy-sell agreement.',
    realRole: 'Key ally/informant. She knew about the SEC whistleblowing plan and provides the crucial context for the motive.',
    isKiller: false,
    isCoConspirator: false,
    keyDetails: [
      'WhatsApp chats confirm the embezzlement discovery',
      'Received last known call from Adrian at 8:50 PM',
      'Knew about "Project Lighthouse"'
    ],
    suspicionLevel: 'low'
  },
  {
    id: 'SUS-007',
    name: 'Robert Chen',
    age: 0,
    occupation: 'None (Fabricated)',
    relationship: 'Claimed Neighbor',
    background: 'Supposedly lives at 749 Elderwood Drive.',
    alibi: 'N/A',
    alibiVerified: false,
    connections: [],
    redHerring: 'Provides a written statement claiming to have seen a man fleeing at 11:30 PM.',
    realRole: 'Does not exist. The statement was fabricated and mailed in by Voss to establish a false timeline that aligned with Elena\'s 911 call.',
    isKiller: false,
    isCoConspirator: false,
    keyDetails: [
      'Address 749 Elderwood belongs to the Miller family (per neighbor Mrs. Patterson)',
      'CCTV confirms no one was on the street at 11:30 PM',
      'Statement submitted by mail, never interviewed in person'
    ],
    suspicionLevel: 'low' as const
  },
  {
    id: 'SUS-008',
    name: 'Maria Santos',
    age: 42,
    occupation: 'Housekeeper',
    relationship: 'Employee',
    background: 'Has cleaned the Whitmore residence for 4 years (Mon/Wed/Fri).',
    alibi: 'At home with family.',
    alibiVerified: true,
    connections: [],
    redHerring: 'Knew the back door was always unlocked and knew about the safe.',
    realRole: 'Innocent witness who provides key context about the house security.',
    isKiller: false,
    isCoConspirator: false,
    keyDetails: [
      'Confirmed Elena habitually left the back door unlocked',
      'Confirmed the office window was intact Monday morning'
    ],
    suspicionLevel: 'low'
  },
  {
    id: 'SUS-009',
    name: 'Nathan Cross',
    age: 55,
    occupation: 'Family Law Attorney',
    relationship: 'Elena\'s Lawyer',
    background: 'Prominent divorce attorney. Has represented several high-profile clients in messy divorces.',
    alibi: 'At home. Received call from Elena at 11:40 PM.',
    alibiVerified: false,
    connections: [
      { suspectId: 'SUS-001', relationship: 'Client', details: 'Advising Elena on divorce.' }
    ],
    redHerring: 'Was he helping Elena orchestrate a murder for financial gain?',
    realRole: 'Just a lawyer doing his job. Actually warned Elena NOT to tamper with the will.',
    isKiller: false,
    isCoConspirator: false,
    keyDetails: [
      'Warned Elena that destroying the will would be a crime',
      'Told her to call 911 when she called him at 11:40 PM',
      'Received a $5,000 retainer from Elena\'s secret account'
    ],
    suspicionLevel: 'low'
  },
  {
    id: 'SUS-010',
    name: 'Officer Ray Dalton',
    age: 28,
    occupation: 'Police Officer',
    relationship: 'First Responder',
    background: 'Rookie officer, 2 years on the force. Arrived first on the scene.',
    alibi: 'On duty.',
    alibiVerified: true,
    connections: [],
    redHerring: 'His sloppy initial report and failure to secure the scene properly raises questions of police corruption (was he bought by Hargrove?).',
    realRole: 'Just incompetent, not corrupt. Turned the thermostat down without logging it properly, almost ruining the time of death estimate.',
    isKiller: false,
    isCoConspirator: false,
    keyDetails: [
      'Noticed the house was warm but didn\'t understand the forensic significance',
      'Turned thermostat down to 68°F at 11:55 PM (per Nest log)',
      'Assumed burglary immediately based on staging'
    ],
    suspicionLevel: 'low'
  }
];
