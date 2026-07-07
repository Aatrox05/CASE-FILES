import { EvidenceItem } from '@/types';

/**
 * Crime Scene Evidence (CS-001 through CS-008)
 */
export const crimeSceneEvidence: EvidenceItem[] = [
  {
    id: 'CS-001',
    title: 'Crime Scene Overview — Living Room / Home Office',
    category: 'crime-scene',
    format: 'photograph',
    summary: 'Wide-angle photograph of Dr. Adrian Whitmore\'s home office where the body was discovered.',
    content: `METROPOLITAN POLICE DEPARTMENT
CRIME SCENE PHOTOGRAPHY LOG
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Case #: 2024-0917
Photographer: Det. K. Morrison
Date: September 18, 2024
Time: 00:15 AM
Location: 742 Elderwood Drive, Residence of Dr. Adrian Whitmore

PHOTO 001 — OVERVIEW

Wide-angle view of the victim's home office / study. Room is approximately 15x20 feet. 

OBSERVATIONS:
• Victim seated in leather desk chair, slumped forward over mahogany desk
• Single visible wound to upper chest area
• Desk lamp ON (warm light illuminating immediate desk area)
• Overhead light OFF
• Desktop computer monitor ON — screen displaying financial spreadsheet
• Two desk drawers pulled open, contents scattered on floor
• Bookshelf along east wall — books and papers displaced
• French doors to rear patio CLOSED and LOCKED from inside
• Window on north wall — BROKEN (see CS-003 for detail)
• Small amount of blood pooling on desk surface beneath victim
• Victim's reading glasses on desk, undamaged
• Coffee mug (half full, cold) on desk — left side
• Smartphone on desk — right side, screen locked
• Filing cabinet in corner — top drawer forced open
• No signs of struggle beyond ransacked drawers
• Room temperature noted as unusually warm

CHAIN OF CUSTODY: Photo transferred to evidence server at 01:22 AM`,
    locked: false,
    keyClues: [
      'Room temperature unusually warm',
      'Overhead light OFF but desk lamp ON — victim was working',
      'No signs of struggle — victim didn\'t fight',
      'French doors locked from inside',
      'Computer displaying financial spreadsheet'
    ],
    date: 'September 18, 2024 — 00:15 AM',
    tags: ['crime-scene', 'overview', 'home-office', 'photograph'],
  },
  {
    id: 'CS-002',
    title: 'Crime Scene Detail — Desk Area and Victim Position',
    category: 'crime-scene',
    format: 'photograph',
    summary: 'Close-up photograph of the desk area and victim\'s position.',
    content: `METROPOLITAN POLICE DEPARTMENT
CRIME SCENE PHOTOGRAPHY LOG
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Case #: 2024-0917
PHOTO 002 — DESK AREA DETAIL

Close-up of victim and immediate desk area.

OBSERVATIONS:
• Victim slumped forward, head resting on left arm
• Single gunshot wound visible — upper left chest area
• Moderate blood on shirt front and desk surface
• Victim's right hand hanging at side
• .38 caliber revolver found IN TOP RIGHT DESK DRAWER (drawer partially open)
  — Revolver is registered to the victim (see FOR-010)
  — Drawer shows no signs of forced entry
• Desk surface items:
  — Financial documents (Hargrove & Associates letterhead visible)
  — Yellow legal pad with handwritten notes (collected separately — see DOC-002)
  — Mont Blanc pen
  — Coffee mug — "World's Okayest Accountant" — half full, cold
  — iPhone 15 Pro — screen locked, no visible damage
  — Framed family photograph (victim, wife, and brother — at what appears to be a dinner gathering)
• Desktop computer ON — monitor displaying Excel spreadsheet with financial data
  — Multiple browser tabs open (collected via forensic imaging)
• Leather chair — no damage, no displacement
• Under desk: victim's shoes ON, briefcase present and closed
• Waste basket: crumpled papers, coffee cup from The Rosewood Café

NOTE: Victim appears to have been shot while seated and working. No defensive posture observed.`,
    locked: false,
    keyClues: [
      'Revolver in desk drawer — not in victim\'s hand',
      'Drawer partially open but not forced',
      'Victim shot while seated — no defensive posture',
      'Hargrove & Associates documents on desk',
      'Coffee cup from The Rosewood Café (Easter egg)'
    ],
    date: 'September 18, 2024 — 00:18 AM',
    tags: ['crime-scene', 'desk', 'victim', 'weapon', 'close-up'],
    hasEasterEgg: true,
  },
  {
    id: 'CS-003',
    title: 'Crime Scene Detail — Broken Window (North Wall)',
    category: 'crime-scene',
    format: 'photograph',
    summary: 'Detailed photograph of the broken window on the north wall of the home office.',
    content: `METROPOLITAN POLICE DEPARTMENT
CRIME SCENE PHOTOGRAPHY LOG
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Case #: 2024-0917
PHOTO 003 — BROKEN WINDOW DETAIL

North-facing window of home office. Single-pane window, approximately 3x4 feet.

OBSERVATIONS:
• Window pane shattered — large opening approximately 18 inches in diameter
• Remaining glass fragments in window frame — jagged edges
• IMPORTANT: Majority of glass fragments found on EXTERIOR ground beneath window
  — Several fragments on exterior window ledge
  — Minimal glass on interior floor (only 3 small pieces noted)
  — Glass distribution pattern photographed and documented
• Window lock mechanism — INTACT and in LOCKED position
  — Lock was engaged at time of breakage
• Window frame — no tool marks on exterior
• Exterior ground beneath window — grass, no visible footprints
  — Ground is dry (weather report confirms no rain)
• Interior window sill — small amount of dust disturbed
• Curtain rod displaced slightly
• No blood on glass fragments (exterior or interior)
• Window faces side yard — not visible from street
  — Nearest neighbor's window is ~50 feet away, faces different direction

INVESTIGATOR NOTE (Det. Morrison): Glass distribution seems inconsistent with exterior-to-interior break-in. Recommend forensic glass analysis. (See FOR-005)

PHOTO 003-B: Close-up of glass fragments on exterior ground.
PHOTO 003-C: Close-up of window lock mechanism in locked position.`,
    locked: false,
    keyClues: [
      'Glass fragments fell OUTWARD — window broken from inside',
      'Window lock was in LOCKED position when broken',
      'No tool marks on exterior frame',
      'No footprints beneath window',
      'Inconsistent with break-in — staged'
    ],
    date: 'September 18, 2024 — 00:22 AM',
    tags: ['crime-scene', 'window', 'break-in', 'staged', 'key-evidence'],
  },
  {
    id: 'CS-004',
    title: 'Crime Scene Detail — Rear Patio Door',
    category: 'crime-scene',
    format: 'photograph',
    summary: 'Photograph of the rear patio door and entry area.',
    content: `METROPOLITAN POLICE DEPARTMENT
CRIME SCENE PHOTOGRAPHY LOG
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Case #: 2024-0917
PHOTO 004 — REAR PATIO DOOR

French doors leading from dining room to rear patio / garden area.

OBSERVATIONS:
• Double French doors — wood frame with glass panels
• Both doors CLOSED at time of discovery
• Door lock — standard deadbolt
  — Deadbolt in UNLOCKED position
  — Interior thumb-turn in horizontal (unlocked) orientation
• Door handle — no signs of forced entry
• No tool marks, no scratches, no damage to frame or lock mechanism
• Glass panels intact — no breakage
• Exterior patio area:
  — Concrete patio, then grass yard
  — Patio furniture undisturbed
  — Back gate leads to alley — gate is UNLOCKED
  — Alley connects to Maple Street (one block south)
  — No security camera covering rear of property
• Interior:
  — Door mat slightly askew
  — No muddy footprints (dry evening per weather report)
• Housekeeper Maria Santos confirmed in initial interview that 
  rear door "is almost never locked — Mrs. Whitmore doesn't like 
  carrying the key when she walks the dog"

NOTE: Rear door represents unmonitored entry/exit point. Back alley 
provides discrete access from adjacent street with no camera coverage.`,
    locked: false,
    keyClues: [
      'Back door UNLOCKED — habitual per housekeeper',
      'No forced entry — someone walked right in',
      'Back alley provides discrete access — no cameras',
      'Not visible from street',
      'Elena habitually leaves it unlocked'
    ],
    date: 'September 18, 2024 — 00:25 AM',
    tags: ['crime-scene', 'entry-point', 'back-door', 'unlocked'],
  },
  {
    id: 'CS-005',
    title: 'Crime Scene Diagram — Victim Position and Room Layout',
    category: 'crime-scene',
    format: 'map',
    summary: 'Official crime scene sketch showing the room layout, victim position, and key evidence locations.',
    content: `METROPOLITAN POLICE DEPARTMENT
CRIME SCENE SKETCH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Case #: 2024-0917
Drawn by: CSI Tech J. Rivera
Date: September 18, 2024
Location: Home Office, 742 Elderwood Drive
Scale: 1 inch = 3 feet

┌─────────────────────────────────────────────┐
│                 NORTH WALL                   │
│            [BROKEN WINDOW - CS-003]          │
│    ┌──────────────────┐                      │
│    │   BOOKSHELF      │         ┌─────┐     │
│    │   (displaced)    │         │FILING│     │
│    │                  │         │CAB.  │     │
│    └──────────────────┘         │(forced│    │
│                                  │open) │    │
│ W                                └─────┘  E │
│ E    ┌─────────────────────┐              A │
│ S    │                     │              S │
│ T    │      DESK           │              T │
│      │   ┌───┐             │                │
│ W    │   │ V │ ← VICTIM    │              W │
│ A    │   │   │   (seated)  │              A │
│ L    │   └───┘             │              L │
│ L    │      [weapon in     │              L │
│      │       R drawer]     │                │
│      └─────────────────────┘                │
│                                              │
│     [shell casing                            │
│      found here - 3ft                        │
│      from desk]                              │
│                                              │
│                 SOUTH WALL                   │
│         [FRENCH DOORS - to patio]            │
│         [CLOSED but UNLOCKED]                │
└─────────────────────────────────────────────┘

ENTRY POINTS:
A — Main hallway door (EAST WALL) — open at discovery
B — French doors to patio (SOUTH WALL) — closed, unlocked
C — Broken window (NORTH WALL) — glass fell outward

MEASUREMENTS:
• Room: 15 ft x 20 ft
• Desk to broken window: 8 ft
• Shell casing: 3 ft south of desk, on hardwood floor
• Victim to nearest door: 6 ft
• Filing cabinet to desk: 5 ft`,
    locked: false,
    keyClues: [
      'Shell casing 3ft from desk — ejected from revolver',
      'Multiple entry points — back door most discrete',
      'Victim faced away from both doors',
      'Filing cabinet forced open'
    ],
    date: 'September 18, 2024',
    tags: ['crime-scene', 'diagram', 'floor-plan', 'layout'],
  },
  {
    id: 'CS-006',
    title: 'Crime Scene Detail — Shell Casing Location',
    category: 'crime-scene',
    format: 'photograph',
    summary: 'Photograph of the recovered shell casing with evidence marker.',
    content: `METROPOLITAN POLICE DEPARTMENT
CRIME SCENE PHOTOGRAPHY LOG
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Case #: 2024-0917
PHOTO 006 — SHELL CASING

Single shell casing recovered from hardwood floor.

LOCATION: Approximately 3 feet south of desk, slightly to the right
EVIDENCE MARKER: #7

OBSERVATIONS:
• .38 Special casing
• Brass, Winchester brand
• Consistent with ammunition type found in victim's revolver
• Position suggests firearm was discharged from close proximity to desk
• Casing trajectory consistent with revolver ejection pattern
  when fired from approximately 2-3 feet in front of and slightly 
  to the right of the victim
• No additional casings found — single shot fired
• Casing shows no signs of weathering — recently discharged
• Fingerprint analysis of casing: NEGATIVE (wiped or gloved hands)

COLLECTED: September 18, 2024 at 01:05 AM
CHAIN OF CUSTODY: Sealed evidence bag #2024-0917-007`,
    locked: false,
    keyClues: [
      'Single shot fired',
      'Fired from 2-3 feet — close range',
      'No fingerprints on casing — wiped or gloved',
      'Matches victim\'s own revolver ammunition'
    ],
    date: 'September 18, 2024 — 01:05 AM',
    tags: ['crime-scene', 'shell-casing', 'ballistics', 'evidence'],
  },
  {
    id: 'CS-007',
    title: 'Crime Scene Detail — Ransacked Desk Drawers',
    category: 'crime-scene',
    format: 'photograph',
    summary: 'Photographs of opened desk drawers and scattered contents.',
    content: `METROPOLITAN POLICE DEPARTMENT
CRIME SCENE PHOTOGRAPHY LOG
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Case #: 2024-0917
PHOTO 007 — DESK DRAWERS

Detail photographs of the desk drawers and scattered contents.

PHOTO 007-A: LEFT SIDE DRAWERS
• Top drawer: Partially open, contents appear rummaged
  — Pens, paperclips, stapler displaced
  — Personal items: keys, wallet (cash still inside — $240)
• Middle drawer: Fully open, files pulled partway out
  — Tax documents, insurance papers
  — Personal correspondence folder
• Bottom drawer: Closed, undisturbed

PHOTO 007-B: RIGHT SIDE DRAWERS  
• Top drawer: Partially open — CONTAINS REVOLVER
  — .38 caliber revolver resting atop scattered papers
  — One round discharged, four remaining
  — See FOR-001 for fingerprint analysis
• Middle drawer: Open, contents tossed
  — Business cards, external hard drive (collected)
  — USB drives (2x, collected)
• Bottom drawer: Open, files scattered on floor beneath

OBSERVATIONS:
• Despite apparent "ransacking," victim's wallet with $240 cash 
  was NOT taken
• Expensive watch still on victim's wrist (Rolex Submariner)
• Desktop computer and two monitors NOT taken
• Laptop reported missing by Mrs. Whitmore — "silver MacBook Pro"
• iPad in living room — NOT taken
• Staging assessment: The selective nature of the "burglary" is 
  inconsistent with typical residential break-ins. High-value 
  items left behind while only laptop taken.

INVESTIGATOR NOTE: The ransacking appears superficial. Drawers were 
opened and contents displaced, but there is no deep searching pattern. 
This may indicate staging rather than a genuine burglary.`,
    locked: false,
    keyClues: [
      'Cash and Rolex NOT taken — unusual for burglary',
      'Only laptop "missing" — convenient',
      'Ransacking appears superficial and staged',
      'Revolver in top-right drawer, not in victim\'s hand',
      'No deep searching pattern'
    ],
    date: 'September 18, 2024 — 00:30 AM',
    tags: ['crime-scene', 'staging', 'burglary', 'desk', 'drawers'],
  },
  {
    id: 'CS-008',
    title: 'Building Floor Plan — 742 Elderwood Drive',
    category: 'crime-scene',
    format: 'map',
    summary: 'Complete floor plan of the Whitmore residence showing all rooms and entry points.',
    content: `METROPOLITAN POLICE DEPARTMENT
BUILDING FLOOR PLAN — EVIDENCE REFERENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Case #: 2024-0917
Property: 742 Elderwood Drive
Type: Single-story residential, ~2,800 sq ft
Built: 1998

FIRST FLOOR PLAN:

┌──────────────────────────────────────────────────────────┐
│                                                          │
│   ┌──────────┐  ┌─────────┐  ┌──────────────────────┐   │
│   │          │  │         │  │                      │   │
│   │ MASTER   │  │ GUEST   │  │   HOME OFFICE ★      │   │
│   │ BEDROOM  │  │ BEDROOM │  │   (Crime Scene)      │   │
│   │          │  │         │  │   [Broken window →]   │   │
│   │          │  │         │  │                      │   │
│   └────┬─────┘  └────┬────┘  └──────────┬───────────┘   │
│        │              │                  │               │
│   ─────┴──────────────┴──────────────────┴────────       │
│                    HALLWAY                               │
│   ─────┬──────────────┬──────────────────┬────────       │
│        │              │                  │               │
│   ┌────┴─────┐  ┌─────┴────────┐  ┌─────┴──────────┐   │
│   │          │  │              │  │                │   │
│   │ BATHROOM │  │   KITCHEN    │  │   LIVING       │   │
│   │          │  │              │  │   ROOM         │   │
│   └──────────┘  │              │  │                │   │
│                 └──────┬───────┘  └────────────────┘   │
│                        │                               │
│                 ┌──────┴───────┐                        │
│      [FRONT    │              │    [BACK DOOR →        │
│       DOOR]    │  DINING      │     TO PATIO]          │
│                │  ROOM        │    [UNLOCKED]          │
│                │              │                        │
│                └──────────────┘    [→ ALLEY →          │
│                                      MAPLE ST]         │
└──────────────────────────────────────────────────────────┘

★ = Crime Scene (Home Office)
→ = Entry/Exit Points

KEY DISTANCES:
• Front door to home office: ~35 feet through hallway
• Back door (dining room) to home office: ~25 feet through hallway
• Back door to rear alley: ~40 feet across patio and yard
• Rear alley to Maple Street: ~100 feet

SECURITY:
• Front door: Deadbolt + electronic keypad (code: 742742)
• Back door: Standard deadbolt (frequently left unlocked)
• Home security system: SimpliSafe panel in hallway
  — System was DISABLED at 8:30 PM on night of murder (see SEC-001)
• Cameras: 1x doorbell camera (front only) — NO rear camera

NOTABLE:
• Home office has NO direct exterior door
• Back door and alley NOT visible from any street
• Back gate has no lock
• Neighbor properties separated by ~30 ft on each side
• Street lighting on Elderwood Drive but NOT in rear alley`,
    locked: false,
    keyClues: [
      'Back door route is only 25 feet to office through hallway',
      'No rear camera — back approach completely unmonitored',
      'Security system disabled at 8:30 PM',
      'Back alley provides untraceable access',
      'Front doorbell camera wouldn\'t capture rear entry'
    ],
    date: 'September 18, 2024',
    tags: ['floor-plan', 'building', 'layout', 'entry-points', 'security'],
  },
];
