import { EvidenceItem } from '@/types';

/**
 * Document Evidence (DOC-001 through DOC-012)
 */
export const documentEvidence: EvidenceItem[] = [
  {
    id: 'DOC-001',
    title: 'Initial Police Incident Report',
    category: 'documents',
    format: 'document',
    summary: 'The initial responding officer\'s report from the night of the murder.',
    content: `METROPOLITAN POLICE DEPARTMENT
INCIDENT REPORT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

INCIDENT #: 24-44821
DATE/TIME REPORTED: Sep 17, 2024 / 23:47 HRS
LOCATION: 742 Elderwood Drive
REPORTING OFFICER: Officer Ray Dalton, Badge #8812

NATURE OF CALL: 10-31 (Burglary/Homicide)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

NARRATIVE:

Responded to 911 call from female caller (later identified as 
Elena Whitmore, wife of victim) stating her husband had been shot 
by an intruder. Arrived on scene at 23:55 HRS.

Made entry through front door, which was open. Met by Mrs. Whitmore 
in front hallway. She was highly distressed and pointing toward 
home office. 

Proceeded to home office. Discovered white male victim (identified 
as Adrian Whitmore, 52) seated at desk with apparent gunshot wound 
to chest. No signs of life. Secured scene and requested EMS and CSI.

OBSERVATIONS:
- North window broken (glass on floor and outside)
- Desk drawers pulled out, papers everywhere
- Victim's laptop reported missing by Mrs. Whitmore
- Gun (revolver) found in partially open desk drawer
- House temperature felt unusually warm

STATEMENT OF ELENA WHITMORE:
Mrs. Whitmore stated she arrived home from dinner at approx 23:40 HRS. 
She went upstairs to change clothes. Upon coming downstairs, she noticed 
a draft, investigated the office, and found the victim. She claims she 
called 911 immediately.

INITIAL ASSESSMENT:
Apparent burglary gone wrong. Intruder likely entered through broken 
office window, encountered victim, fired one shot, took laptop, and fled.

EVIDENCE SECURED: Yes
CSI NOTIFIED: Yes (Arrived 00:15 HRS)

/s/ Officer Ray Dalton`,
    locked: false,
    keyClues: [
      'Dalton assumed burglary based on staging',
      'Dalton noted the warm house temperature',
      'Elena claimed she arrived at 23:40 (lie - arrived 21:43)',
      'Elena claimed she called 911 immediately (lie)',
      'Initial report sets up the false narrative'
    ],
    date: 'September 17, 2024',
    tags: ['report', 'dalton', 'police', 'initial'],
  },
  {
    id: 'DOC-002',
    title: 'Adrian\'s Handwritten Notes',
    category: 'documents',
    format: 'handwritten',
    summary: 'Yellow legal pad notes found on the victim\'s desk.',
    content: `[HANDWRITTEN NOTES ON YELLOW LEGAL PAD]

H&A Review - M.H. Accounts

Project Lighthouse:
- M.H. personal acct correlation
- S.H. signatures (blind??)
- Meridian, Apex, Lakeview
- $3.2m total (2021-2024)

Need to secure the drive.
Tell Lisa on Monday.
Call SEC - 9am.

(Doodles of lighthouses in the margins)

James called again. Need to deal with Dad's stuff. 
Maybe just give him the Oak St property to be done with it?

Elena - dinner at Bella tonight. Try to talk when she gets back.
Things can't go on like this.`,
    locked: false,
    keyClues: [
      'Project Lighthouse = Hargrove embezzlement investigation',
      'M.H. = Marcus Hargrove, S.H. = Sophie Hargrove',
      'Confirms Adrian planned to go to SEC on Monday',
      'Adrian was considering giving James property to settle dispute',
      'Adrian wanted to talk to Elena about their marriage'
    ],
    date: 'September 17, 2024',
    tags: ['notes', 'handwritten', 'hargrove', 'james', 'elena'],
  },
  {
    id: 'DOC-003',
    title: 'Letter from James Whitmore',
    category: 'documents',
    format: 'handwritten',
    summary: 'An angry letter sent from James to Adrian regarding their father\'s estate.',
    content: `[HANDWRITTEN LETTER - POSTMARKED SEP 4, 2024]

Adrian,

I'm writing this because you won't pick up my calls.

Dad's will is a joke and you know it. You manipulated him in 
those last months when his mind was going. Leaving the house 
and the investments to you, while I get the "sentimental" items? 

I've talked to a lawyer. He says we have a case for undue 
influence. But I don't want to drag this through court if we 
can settle it like brothers. 

I need $150k to get my business off the ground. That's a fraction 
of what you inherited. 

If you don't make this right, I'm going to take legal action. 
I'm coming over next week to get copies of his medical records.

Don't ignore me.

- James`,
    locked: false,
    keyClues: [
      'Establishes motive for James (financial dispute, anger)',
      'James demanded $150k from the estate',
      'Confirms James planned to visit the house for documents',
      'Provides context for their argument on Sep 17'
    ],
    date: 'September 4, 2024',
    tags: ['letter', 'james', 'motive', 'dispute'],
  },
  {
    id: 'DOC-004',
    title: 'Elena\'s Diary Excerpt',
    category: 'documents',
    format: 'handwritten',
    summary: 'A page from Elena Whitmore\'s personal diary found in her bedside table.',
    content: `[DIARY EXCERPT - SEP 14, 2024]

I can't take this anymore. Adrian is always working, always stressed, 
always distant. We live in the same house but we might as well be 
strangers.

I met with Nathan again. He says I need to file soon, before Adrian 
figures out I've been moving money. But if I file, what happens with 
the will? If he dies, James gets everything. If we divorce, I get half. 

It feels so cold calculating it like this, but I have to protect myself.

Also, I've been feeling weird lately. Like someone is watching the house. 
I saw a dark sedan parked down the street twice this week. Maybe I'm just 
paranoid because of the divorce stuff. 

I need this to be over.`,
    locked: false,
    keyClues: [
      'Elena was planning divorce and moving money',
      'She knew about the will favoring James',
      'She noticed someone watching the house (Voss)',
      'Establishes she wanted financial security, not necessarily murder'
    ],
    date: 'September 14, 2024',
    tags: ['diary', 'elena', 'divorce', 'voss', 'surveillance'],
  },
  {
    id: 'DOC-005',
    title: 'Letter from Marcus Hargrove',
    category: 'documents',
    format: 'document',
    summary: 'A typed letter from Marcus Hargrove to Adrian Whitmore, found in Adrian\'s files.',
    content: `HARGROVE & ASSOCIATES, LLP
Attorneys at Law
200 Financial Plaza, Suite 400

September 12, 2024

PERSONAL AND CONFIDENTIAL

Adrian,

I understand from Lisa that your audit of our accounts is taking 
longer than expected. I appreciate your thoroughness, as always.

However, I want to emphasize that some of the internal structures 
regarding our client trust accounts are complex and proprietary. 
If you have questions about specific transfers, particularly those 
involving Meridian or Apex, I insist you come directly to me.

Do not trouble the junior partners, including Sophie, with these 
matters. They lack the necessary context.

We value our relationship with Whitmore & Pham. I would hate to see 
a misunderstanding jeopardize our lucrative consulting arrangement. 
Perhaps we can meet next week to finalize the report together.

Best regards,

[Signature]
Marcus R. Hargrove
Senior Partner`,
    locked: false,
    keyClues: [
      'Hargrove knew Adrian was investigating the shell companies',
      'Hargrove explicitly protected Sophie from questioning',
      'Veiled threat regarding their "lucrative consulting arrangement"',
      'Shows Hargrove was trying to manage the fallout before the murder'
    ],
    date: 'September 12, 2024',
    tags: ['letter', 'hargrove', 'threat', 'embezzlement'],
  },
  {
    id: 'DOC-006',
    title: 'Newspaper Clipping',
    category: 'documents',
    format: 'newspaper',
    summary: 'A clipping from a local business journal found in Adrian\'s desk.',
    content: `METROPOLITAN BUSINESS JOURNAL
August 28, 2024

HARGROVE & ASSOCIATES NAMED 'LAW FIRM OF THE YEAR'

Prominent local law firm Hargrove & Associates celebrated its 20th 
anniversary this week by taking home the prestigious 'Law Firm of 
the Year' award at the Metropolitan Legal Association gala.

Senior Partner Marcus Hargrove accepted the award, accompanied by 
his daughter, newly minted Junior Partner Sophie Hargrove. 

"This firm is a family," Marcus Hargrove said during his speech. 
"And I am incredibly proud to have my daughter working beside me, 
carrying our legacy into the future."

The firm has seen record profits over the past three years, 
expanding its corporate litigation department significantly.

[Photo: Marcus Hargrove and Sophie Hargrove smiling holding a glass award.]`,
    locked: false,
    keyClues: [
      'Highlights the close relationship between Marcus and Sophie',
      'Notes "record profits over the past three years" (aligns with embezzlement timeline)',
      'Provides context for Marcus\'s motive: protecting his daughter and legacy'
    ],
    date: 'August 28, 2024',
    tags: ['newspaper', 'hargrove', 'sophie', 'motive'],
  },
  {
    id: 'DOC-007',
    title: 'Family Photograph (September 10)',
    category: 'documents',
    format: 'photograph',
    summary: 'A photograph taken during a family dinner at the Whitmore residence.',
    content: `[PHOTOGRAPH]

Description: A casual photograph taken in the Whitmore dining room.
Date stamped on back: "Dinner - Sept 10, 2024"

Subjects: 
- Adrian Whitmore (smiling, holding a glass of wine)
- James Whitmore (looking serious, holding a .38 revolver, pointing it safely at the floor)
- Elena Whitmore (in the background, bringing food to the table)

Written on the back in Adrian's handwriting:
"Showing James Dad's old service revolver. Finally having a decent conversation."`,
    locked: false,
    keyClues: [
      'Proves James handled the murder weapon on September 10',
      'Explains why James\'s fingerprints are on the gun',
      'Confirms the gun belonged to their father (sentimental value)',
      'Helps clear James when combined with fingerprint aging analysis'
    ],
    date: 'September 10, 2024',
    tags: ['photograph', 'james', 'weapon', 'alibi'],
  },
  {
    id: 'DOC-008',
    title: 'Sophie Hargrove Employment Contract (Excerpt)',
    category: 'documents',
    format: 'document',
    summary: 'Pages from Sophie Hargrove\'s partnership agreement, found on Adrian\'s USB drive.',
    content: `HARGROVE & ASSOCIATES, LLP
PARTNERSHIP AGREEMENT - SCHEDULE C
AUTHORIZATIONS & POWERS

[...]

4.2 Financial Authority. As a Junior Partner, SOPHIE HARGROVE is 
hereby granted signatory authority over the firm's Operating Accounts 
and designated Client Trust Accounts, subject to the oversight of the 
Managing Partner.

4.3 Digital Signatures. The Partner acknowledges that the firm utilizes 
secure digital signature software for routine disbursements. The Partner 
authorizes the Managing Partner (Marcus Hargrove) to apply her digital 
signature to routine transfers below $50,000 without requiring 
individual review, provided such transfers are logged in the firm's 
central accounting system.

[...]

[Signature: Sophie Hargrove]
Date: January 15, 2021`,
    locked: false,
    keyClues: [
      'Sophie authorized Marcus to use her digital signature for transfers',
      'Explains how Sophie\'s signature was on the embezzled funds without her knowledge',
      'Dated Jan 2021 (start of the embezzlement)',
      'Marcus set her up as the fall guy, though likely to protect himself, not her'
    ],
    date: 'January 15, 2021',
    tags: ['contract', 'sophie', 'hargrove', 'embezzlement'],
  },
  {
    id: 'DOC-009',
    title: 'Daniel Voss PI License & Background',
    category: 'documents',
    format: 'document',
    summary: 'Background check run by Adrian Whitmore on Daniel Voss.',
    content: `WHITMORE & PHAM FORENSIC CONSULTING
INTERNAL BACKGROUND CHECK RESULT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SUBJECT: VOSS, Daniel Robert
DOB: 11/04/1975
OCCUPATION: Private Investigator (Licensed, State of CA)
BUSINESS: Voss Investigations LLC

LICENSE STATUS: Active (Warning on file)
WARNING HISTORY: 
- 2018: Reprimanded for trespassing during surveillance
- 2021: Complaint filed for harassment (dismissed)

PRIOR EMPLOYMENT:
- 1998-2005: Metropolitan Police Department (Patrol Officer)
  * Resigned in lieu of termination following excessive force complaint
- 2005-Present: Private Investigator

EDUCATION:
- State University (1993-1997) - B.A. Criminal Justice

KNOWN ASSOCIATES / CLIENTS:
- Frequently contracted by defense law firms
- Primary client: Hargrove & Associates (since 2015)

NOTES (Added by Adrian):
He's an ex-cop. Knows how to clean a scene. Hargrove uses him for 
the dirty work. Need to watch my back.`,
    locked: false,
    keyClues: [
      'Voss is an ex-cop (explains why he knows forensics/staging)',
      'Voss has worked for Hargrove since 2015',
      'Adrian knew Voss was dangerous',
      'Voss attended State University (1993-1997)'
    ],
    date: 'September 17, 2024',
    tags: ['background', 'voss', 'hargrove'],
  },
  {
    id: 'DOC-010',
    title: 'Witness Statement — "Robert Chen"',
    category: 'documents',
    format: 'document',
    summary: 'A written statement submitted to police the day after the murder.',
    content: `METROPOLITAN POLICE DEPARTMENT
WITNESS STATEMENT FORM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

STATEMENT SUBMITTED BY: Robert Chen
ADDRESS: 749 Elderwood Drive (across street from crime scene)
DATE SUBMITTED: Sep 18, 2024 (via mail)

STATEMENT:

I am writing this because I had to leave town for a business trip 
early this morning, but I saw something last night (Sept 17) that 
might be important regarding Dr. Whitmore.

Around 11:30 PM, I was looking out my front window. I saw a man 
running away from the Whitmore house. He was wearing a dark hoodie 
and carrying a silver laptop. He ran down the street and got into 
a dark-colored sedan, then sped off. 

I didn't hear a gunshot, but I saw Mrs. Whitmore's car pull into 
the driveway shortly after, maybe around 11:40 PM. 

I hope this helps your investigation. 

Signed,
Robert Chen`,
    locked: false,
    keyClues: [
      'Supports the 11:30 PM time of death',
      'Supports the "burglary/stolen laptop" narrative',
      'Submitted via mail — not interviewed in person',
      'Address is 749 Elderwood Drive',
      'This is a FABRICATED statement to establish a false timeline'
    ],
    date: 'September 18, 2024',
    tags: ['statement', 'chen', 'false-timeline', 'red-herring'],
  },
  {
    id: 'DOC-011',
    title: 'Neighbor Statement — Mrs. Patterson',
    category: 'documents',
    format: 'document',
    summary: 'Police interview transcript with the next-door neighbor.',
    content: `METROPOLITAN POLICE DEPARTMENT
WITNESS INTERVIEW TRANSCRIPT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

WITNESS: Martha Patterson (Age 72)
ADDRESS: 744 Elderwood Drive (next door, south side)
INTERVIEWER: Det. K. Morrison
DATE: Sep 18, 2024

[...]

MORRISON: Did you hear anything unusual last night around 11:30 PM?

PATTERSON: 11:30? Heavens no, I was fast asleep. My hearing aids 
were out. But I did hear something earlier.

MORRISON: What time was that?

PATTERSON: Right around 9:15 PM. I was watching Jeopardy, well, 
the end of it. I heard a loud 'pop'. 

MORRISON: Like a gunshot?

PATTERSON: Sounded like a car backfiring, or maybe a heavy book 
dropping. It wasn't super loud, just a sharp crack. Came from 
the Whitmore house. 

MORRISON: Did you see anyone?

PATTERSON: No. I looked out my side window, but their house was 
dark except for the office lamp. I didn't see anyone outside.

MORRISON: Do you know a Robert Chen at 749 Elderwood?

PATTERSON: Who? No one named Chen lives on this block. 749 is the 
Miller family. They've lived there for ten years.

[...]`,
    locked: false,
    keyClues: [
      'Heard a "pop" around 9:15 PM — the actual gunshot',
      'Confirms 9:15 PM time of death',
      'Proves "Robert Chen" is a fake person (749 is the Millers)',
      'Office lamp was on, rest of house dark'
    ],
    date: 'September 18, 2024',
    tags: ['statement', 'patterson', 'timeline', 'chen-fake'],
  },
  {
    id: 'DOC-012',
    title: 'Housekeeper Statement — Maria Santos',
    category: 'documents',
    format: 'document',
    summary: 'Police interview transcript with the Whitmore family housekeeper.',
    content: `METROPOLITAN POLICE DEPARTMENT
WITNESS INTERVIEW TRANSCRIPT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

WITNESS: Maria Santos
ROLE: Housekeeper for the Whitmores (works M/W/F)
INTERVIEWER: Det. K. Morrison
DATE: Sep 18, 2024

[...]

MORRISON: When were you last at the house?

SANTOS: Yesterday morning. Monday, September 17. From 8 AM to noon.

MORRISON: Was anything unusual?

SANTOS: No. Mr. Whitmore was in his office working. Mrs. Whitmore 
left around 9 for an appointment. 

MORRISON: Did you lock up when you left?

SANTOS: I locked the front door. But the back patio door... Mrs. 
Whitmore always tells me to leave it unlocked. She takes the dog 
out that way and hates carrying keys. 

MORRISON: Always unlocked?

SANTOS: Almost always. Mr. Whitmore complained about it sometimes, 
but she never listened. 

MORRISON: Do they have a safe?

SANTOS: Yes, in the office closet. I don't know the code.

MORRISON: Did you clean the office window yesterday?

SANTOS: Yes. It was fine. Not broken.

[...]`,
    locked: false,
    keyClues: [
      'Confirms back door is habitually left unlocked',
      'Confirms Elena knew the back door was unlocked',
      'Anyone watching the house (Voss) would learn this pattern',
      'Confirms window was intact Monday morning'
    ],
    date: 'September 18, 2024',
    tags: ['statement', 'santos', 'back-door', 'unlocked'],
  }
];
