import { EvidenceItem } from '@/types';
import { EASTER_EGGS } from '@/data/config';

/**
 * Miscellaneous Evidence (MISC-001 through MISC-008)
 */
export const miscellaneousEvidence: EvidenceItem[] = [
  {
    id: 'MISC-001',
    title: 'Weather Report',
    category: 'miscellaneous',
    format: 'document',
    summary: 'Official National Weather Service historical data for the night of the murder.',
    content: `NATIONAL WEATHER SERVICE
HISTORICAL DATA OBSERVATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Date: September 17, 2024
Location: Metropolitan Area (covering Elderwood Drive)

EVENING OBSERVATIONS (18:00 - 00:00):

18:00 - 72°F, Clear, Humidity 45%
19:00 - 70°F, Clear, Humidity 48%
20:00 - 68°F, Clear, Humidity 50%
21:00 - 66°F, Clear, Humidity 52%
22:00 - 65°F, Clear, Humidity 55%
23:00 - 64°F, Clear, Humidity 55%
00:00 - 62°F, Clear, Humidity 58%

Precipitation: 0.00 inches
Wind: Calm, 0-2 mph

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

INVESTIGATOR NOTE (Det. Morrison):
The weather was clear and dry all evening. This contradicts 
Mrs. Whitmore's initial statement where she claimed she "came in 
from the rain" and had to change clothes because she was wet. 

There was no rain. She lied about why she changed clothes. 
(Cross-reference with GSR report FOR-006 - she changed clothes 
before police swabbed her for gunshot residue).`,
    locked: false,
    keyClues: [
      'No rain all evening',
      'Elena lied about coming in from the rain',
      'Provides a fake excuse for why she changed her clothes',
      'Further suspicious behavior from Elena'
    ],
    date: 'September 17, 2024',
    tags: ['weather', 'elena', 'lie', 'clothing'],
  },
  {
    id: 'MISC-002',
    title: 'Adrian\'s Desk Calendar',
    category: 'miscellaneous',
    format: 'document',
    summary: 'Physical desk calendar recovered from the crime scene.',
    content: `[PHYSICAL DESK CALENDAR - SEPTEMBER 2024]

Monday, Sep 11:
- 10:00 AM: H&A Audit Review

Tuesday, Sep 12:
- 1:00 PM: Lunch with Lisa

Wednesday, Sep 13:
- (Blank)

Thursday, Sep 14:
- 4:00 PM: Dentist

Friday, Sep 15:
- 9:00 AM: Finalize H&A numbers
- 7:00 PM: Anniversary dinner (CANCELLED crossed out)

Saturday, Sep 16:
- Work on Project L.

Sunday, Sep 17 (DAY OF MURDER):
- (Blank)

Monday, Sep 18:
- ★ 9:00 AM: SEC - SUBMIT FILE
- 2:00 PM: H&A meeting with Marcus

Tuesday, Sep 19:
- (Blank)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

NOTES:
Adrian clearly intended to submit his evidence to the SEC on Monday morning, 
and then face Marcus Hargrove that afternoon. He was murdered the night before.`,
    locked: false,
    keyClues: [
      'Confirms intent to go to SEC on Monday',
      'Meeting scheduled with Marcus for Monday afternoon',
      'Anniversary dinner was cancelled (marital issues)'
    ],
    date: 'September 2024',
    tags: ['calendar', 'timeline', 'sec'],
  },
  {
    id: 'MISC-003',
    title: 'Smart Thermostat Log',
    category: 'miscellaneous',
    format: 'digital',
    summary: 'Data extracted from the home\'s Nest smart thermostat.',
    content: `METROPOLITAN POLICE DEPARTMENT
DIGITAL FORENSICS UNIT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SMART HOME DEVICE LOG: NEST THERMOSTAT
Location: 742 Elderwood Drive

Date: September 17, 2024

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Whitmore residence uses a Nest smart thermostat, accessible 
via the device interface or mobile app.

ACTIVITY LOG:

07:00 AM - Set to 70°F (Schedule)
08:30 AM - Set to 74°F (Eco mode - away)
12:30 PM - Set to 70°F (Adrian arrives home)
[...]
18:00 PM - Maintained at 70°F

21:20 PM - ★ SET TO 82°F (Manual adjustment via Device Interface) ★

23:55 PM - Set to 68°F (Manual adjustment via Device Interface)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ANALYSIS:

At 9:20 PM, someone manually walked up to the thermostat panel on the wall 
and cranked the heat up to 82 degrees. 

This occurred approximately 5-10 minutes AFTER the estimated time of death 
(9:10-9:15 PM). The killer deliberately raised the temperature in the house 
before leaving. 

Why? To slow down the body's cooling rate. This artificially inflates the 
estimated time of death (see Medical Examiner report MED-003). 

This points to a killer with forensic knowledge or experience in law 
enforcement (Daniel Voss is a former police officer).

At 11:55 PM, Officer Dalton arrived and immediately noticed how hot the house 
was, turning the thermostat down to 68°F.`,
    locked: false,
    keyClues: [
      'Thermostat turned up to 82°F at 9:20 PM',
      'Done manually at the wall panel',
      'Killer intentionally tried to mess with Time of Death estimation',
      'Points to killer with forensic/police knowledge (Voss)',
      'Confirms murder happened right before 9:20 PM'
    ],
    date: 'September 17, 2024',
    tags: ['thermostat', 'time-of-death', 'voss', 'forensic-knowledge', 'critical'],
  },
  {
    id: 'MISC-004',
    title: 'Property Records - 742 Elderwood',
    category: 'miscellaneous',
    format: 'document',
    summary: 'City property and zoning records for the Whitmore residence.',
    content: `CITY OF METROPOLIS
DEPARTMENT OF BUILDING AND ZONING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PROPERTY RECORD 

Address: 742 Elderwood Drive
Owner: Adrian J. Whitmore
Year Built: 1998
Lot Size: 0.25 acres
Zoning: R-1 (Single Family Residential)

NOTABLE FEATURES:
- Property backs up to a city-maintained utility alley.
- Utility alley provides access for waste management and power lines.
- Alley connects directly to Maple Street to the south.
- Due to a 6-foot privacy fence installed in 2015, the rear patio and 
  back door of the residence are NOT visible from the utility alley or 
  any neighboring properties.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

INVESTIGATOR NOTE:
The utility alley is a massive security blind spot. There are no city 
cameras, and the high fences mean neighbors can't see anything. Someone 
could park on Maple Street, walk up the alley, enter the Whitmore's back 
gate, and walk right into the (habitually unlocked) back door without 
ever being seen by anyone.`,
    locked: false,
    keyClues: [
      'Utility alley provides hidden access to the back of the house',
      'Alley connects to Maple Street (where Voss parked)',
      '6-foot privacy fence blocks view from neighbors',
      'Explains how Voss got in and out completely unseen'
    ],
    date: 'Current',
    tags: ['property', 'location', 'alley', 'access'],
  },
  {
    id: 'MISC-005',
    title: 'Phone Records - Marcus Hargrove',
    category: 'miscellaneous',
    format: 'digital',
    summary: 'Subpoenaed phone records for Marcus Hargrove\'s personal mobile.',
    content: `METROPOLITAN POLICE DEPARTMENT
DIGITAL FORENSICS UNIT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PHONE CALL LOG — SUBPOENA EXTRACT

Owner: Marcus R. Hargrove
Carrier: AT&T
Number: (555) 414-9920

Date: September 17, 2024

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CALLS — SEPTEMBER 17, 2024 (Selected):

08:00 AM | OUT | (555) 993-0047 | Unknown | 5 min ★
09:15 AM | IN  | (555) 623-1100 | Office  | 2 min
10:30 AM | OUT | (555) 888-2211 | Sophie  | 4 min
14:00 PM | OUT | (555) 623-1100 | Office  | 12 min
18:30 PM | OUT | (555) 993-0047 | Unknown | 3 min ★
21:35 PM | IN  | (555) 993-0047 | Unknown | 1 min ★

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ANALYSIS:

Hargrove had three calls with the unknown number (555) 993-0047 on the 
day of the murder. 

This number belongs to an unregistered prepaid "burner" phone.

The final call at 9:35 PM is highly suspicious, occurring mere minutes 
after the estimated time of death, while Hargrove was supposedly working 
alone in his office.

We need to identify the owner of this burner phone. If we can link the 
burner phone to Daniel Voss, we have proof of a conspiracy.`,
    locked: false,
    keyClues: [
      'Hargrove communicated with a burner phone 3 times on murder day',
      '9:35 PM call aligns with the post-murder getaway',
      'Provides the link needed to unlock the burner phone records (DIG-004)'
    ],
    date: 'September 17, 2024',
    tags: ['phone', 'hargrove', 'burner', 'conspiracy'],
  },
  {
    id: 'MISC-006',
    title: 'State University Yearbook (1996)',
    category: 'miscellaneous',
    format: 'photograph',
    summary: 'An archived page from the State University yearbook.',
    content: `[SCANNED YEARBOOK PAGE - STATE UNIVERSITY 1996]

Page 142 - Junior Class 

[Grid of student portraits]

Row 3, Picture 4: Elena M. Davis (Maiden name of Elena Whitmore)
Row 4, Picture 2: Daniel R. Voss

[Photo at bottom of page: Candid shot of a group of students at a party]

Caption: "Greek Week Mixer! Elena Davis and Dan Voss enjoy the festivities."
The photo clearly shows a young Elena Whitmore and Daniel Voss standing 
close together, laughing, with Voss's arm around her waist.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

INVESTIGATOR NOTE:
Elena Whitmore and the killer, Daniel Voss, knew each other. They went to 
college together and appear to have been romantically involved or at least 
close friends.

Did they collude? Did Elena hire him? Or is it a coincidence that Hargrove 
hired a PI who happened to be Elena's ex-boyfriend? 

(Note: Financial records show Hargrove paid Voss. There is no financial link 
between Elena and Voss).`,
    locked: true,
    unlockRequirements: ['DOC-009', 'SUS-001'],
    unlockHint: 'Review Daniel Voss\'s background and Elena Whitmore\'s profile to find their connection.',
    keyClues: [
      'Elena and Voss knew each other from college',
      'They were likely dating/involved',
      'Adds a massive layer of suspicion to Elena',
      'Explains why Voss might have known about the back door and safe'
    ],
    date: '1996',
    tags: ['yearbook', 'elena', 'voss', 'connection'],
  },
  {
    id: 'MISC-007',
    title: 'Adrian\'s Sticky Notes',
    category: 'miscellaneous',
    format: 'handwritten',
    summary: 'Small sticky notes recovered from the bezel of Adrian\'s computer monitor.',
    content: `[PHOTOGRAPH OF STICKY NOTES]

Note 1 (Yellow):
"Dry cleaning Tues"

Note 2 (Pink):
"Call James back - figure out the house"

Note 3 (Yellow, heavily underlined):
"S.H. DOESN'T KNOW. DON'T MENTION IT TO HER."

Note 4 (Blue, tucked behind the monitor slightly):
"If M.H. finds out I have the drive, I'm dead."

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ANALYSIS:
Adrian knew the danger he was in. He knew Marcus Hargrove (M.H.) was 
capable of violence. He also firmly believed Sophie Hargrove (S.H.) was 
innocent and unaware of the embezzlement.`,
    locked: false,
    keyClues: [
      'Adrian feared Marcus Hargrove',
      'Adrian believed Sophie was innocent',
      'Confirms the motive: Marcus killed him to get the drive and silence him'
    ],
    date: 'September 17, 2024',
    tags: ['notes', 'hargrove', 'sophie', 'fear'],
  },
  {
    id: 'MISC-008',
    title: 'Elena\'s Digital Calendar',
    category: 'miscellaneous',
    format: 'digital',
    summary: 'Extracted calendar events from Elena Whitmore\'s phone.',
    content: `METROPOLITAN POLICE DEPARTMENT
DIGITAL FORENSICS UNIT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CALENDAR EXTRACTION
Device: iPhone (Elena Whitmore)

Date: September 17, 2024

EVENTS:
10:00 AM - Hair Appointment (Julien's)
13:00 PM - Lunch with Sarah (Cancelled)
19:00 PM - Dinner Reservation: Ristorante Bella (Solo) ★
           Note: "Need time to think about Nathan's advice"

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

INVESTIGATOR NOTE:
Elena had a solo dinner reservation at 7:00 PM. We confirmed with the 
restaurant that she arrived at 7:10 PM and left at approximately 9:25 PM. 

This gives her a solid alibi for the revised time of death (9:00-9:30 PM). 
She was at the restaurant, surrounded by witnesses, when Adrian was shot.

However, she did not arrive home until 9:43 PM, and didn't call police 
until 11:47 PM.`,
    locked: false,
    keyClues: [
      'Provides ironclad alibi for Elena for the actual murder time',
      'She was at dinner until 9:25 PM',
      'She cannot be the shooter'
    ],
    date: 'September 17, 2024',
    tags: ['calendar', 'elena', 'alibi'],
  }
];
