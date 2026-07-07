import { EvidenceItem } from '@/types';

/**
 * Security & Location Evidence (SEC-001 through SEC-007)
 */
export const securityEvidence: EvidenceItem[] = [
  {
    id: 'SEC-001',
    title: 'Home Security System Log',
    category: 'security-location',
    format: 'digital',
    summary: 'Activity log from the Whitmore residence SimpliSafe security system.',
    content: `METROPOLITAN POLICE DEPARTMENT
DIGITAL FORENSICS UNIT — SECURITY SYSTEMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SYSTEM ACTIVITY LOG

Provider: SimpliSafe
Account: AW-742-ELDER
Location: 742 Elderwood Drive
Date: September 17, 2024

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

TIME     | SENSOR/ACTION | STATUS / TRIGGER
---------|---------------|---------------------------
07:15 AM | System        | DISARMED (User: Adrian)
07:16 AM | Front Door    | OPENED
07:18 AM | Front Door    | CLOSED
08:45 AM | System        | ARMED - AWAY (User: Elena)
09:02 AM | Front Door    | OPENED
09:03 AM | Front Door    | CLOSED
12:30 PM | System        | DISARMED (User: Adrian)
12:32 PM | Front Door    | OPENED
12:35 PM | Front Door    | CLOSED
05:55 PM | Front Door    | OPENED
05:56 PM | Front Door    | CLOSED
08:12 PM | Back Door     | OPENED
08:13 PM | Back Door     | CLOSED
08:30 PM | System        | ★ DISABLED ★ (User: Master PIN)
11:47 PM | System        | (Emergency Services arrive)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

NOTES:

1. The system was DISARMED by Adrian at 12:30 PM when he returned home.
2. The front door opened at 5:55 PM (James arriving).
3. The BACK door opened at 8:12 PM (James leaving through the back, 
   as instructed by Adrian's text).
4. At 8:30 PM, the ENTIRE SYSTEM WAS DISABLED using the Master PIN.
   - It was not just disarmed; it was powered down/disabled from the panel.
   - The Master PIN is known only to Adrian and Elena.

WHY WAS IT DISABLED AT 8:30 PM?
If the actual time of death was 9:00-9:30 PM, Adrian was alive at 8:30 PM.
Did he disable it? If so, why? 
Or did the killer force him to disable it? 
Or did the killer know the Master PIN?

★ CORRELATION: 
SimpliSafe connects via Wi-Fi. If the home internet router was rebooted or 
lost power, it might log as "disabled" if the backup battery failed. 
Alternatively, Adrian may have disabled it while working on sensitive 
documents to prevent accidental alarms.`,
    locked: false,
    keyClues: [
      'James left through the back door at 8:12 PM',
      'System was DISABLED at 8:30 PM using Master PIN',
      'Adrian likely disabled it himself (was alive at 8:50 PM)',
      'Explains why there was no alarm when Voss broke the window later'
    ],
    date: 'September 17, 2024',
    tags: ['security', 'alarm', 'timeline'],
  },
  {
    id: 'SEC-002',
    title: 'Neighborhood CCTV Timeline',
    category: 'security-location',
    format: 'digital',
    summary: 'Compiled timeline of street-facing camera footage from Elderwood Drive.',
    content: `METROPOLITAN POLICE DEPARTMENT
VIDEO ANALYSIS UNIT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CCTV COMPILATION LOG
Location: Elderwood Drive (Street-facing cameras only)
Date: September 17, 2024 (17:00 - 00:00 HRS)

SOURCES:
- 738 Elderwood (Ring Doorbell, faces street)
- 745 Elderwood (Driveway cam, captures street traffic)
- 750 Elderwood (Security cam, captures north intersection)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

17:55 - Vehicle identified as belonging to James Whitmore 
        parks on street near 742. 

18:45 - Delivery driver (pizza) stops at 738, leaves 18:50.

19:15 - White SUV passes through.

20:12 - James Whitmore vehicle departs. Heads north. ★

20:30 - Street lights turn on.

20:40 - Unidentified figure walking south on opposite side of street. 
        Too dark for identification. Does not approach 742.

21:43 - Vehicle identified as belonging to Elena Whitmore 
        pulls into driveway of 742 Elderwood. ★

23:45 - No vehicles match the description in "Robert Chen" statement 
        (dark sedan speeding away). ★

23:55 - First MPD patrol unit arrives (Officer Dalton).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CRITICAL ABSENCES:

1. The "Robert Chen" witness statement (DOC-010) claims a man with a 
   laptop ran to a dark sedan and sped off at 11:30 PM. 
   NONE of the street cameras captured this. The street was completely 
   empty from 21:43 until police arrived.

2. No cameras captured anyone entering the rear alley. The alley is 
   not covered by any neighborhood CCTV.`,
    locked: false,
    keyClues: [
      'Confirms James left at 20:12 (8:12 PM)',
      'Confirms Elena arrived at 21:43 (9:43 PM)',
      'PROVES the "Robert Chen" statement is a lie — no fleeing car at 11:30 PM',
      'Alley approach is a blind spot'
    ],
    date: 'September 17, 2024',
    tags: ['cctv', 'video', 'timeline', 'chen-fake'],
  },
  {
    id: 'SEC-003',
    title: 'Street Camera: Maple Street',
    category: 'security-location',
    format: 'photograph',
    summary: 'Still from a traffic camera on Maple Street showing Voss\'s rental car.',
    content: `METROPOLITAN POLICE DEPARTMENT
VIDEO ANALYSIS UNIT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

TRAFFIC CAMERA STILL — MAPLE STREET

Date: September 17, 2024
Time: 20:15:33 (8:15 PM)
Camera: Intersection of Maple St & 4th Ave

[IMAGE DESCRIPTION: A dark gray 2023 Ford Explorer is parked on the side 
of Maple Street, under a streetlamp. The license plate is partially visible: 
7X...42. A figure is seen walking away from the vehicle toward the dark 
alleyway that runs behind Elderwood Drive.]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ANALYSIS:

Vehicle identified as a rental from Hertz (License: 7XCQ42).
Rented by Daniel Voss on September 15, 2024.

The vehicle parked on Maple Street at 8:15 PM. 
Maple Street is exactly one block south of Elderwood Drive, connected by 
the rear alleyway that runs behind the Whitmore residence.

This location allows someone to park discretely and access the rear of 
the Whitmore property without being seen by Elderwood Drive street cameras.

The time (8:15 PM) aligns perfectly with Voss's GPS data (DIG-011) which 
shows his phone stationary at this location starting at 8:15 PM.`,
    locked: false,
    keyClues: [
      'Voss parked rental car on Maple Street at 8:15 PM',
      'Maple Street connects to the back alley of the crime scene',
      'He walked from the car toward the alley',
      'Corroborates the GPS data (phone left in car)'
    ],
    date: 'September 17, 2024',
    tags: ['cctv', 'voss', 'car', 'alley'],
  },
  {
    id: 'SEC-004',
    title: 'ATM Security Camera — Daniel Voss',
    category: 'security-location',
    format: 'photograph',
    summary: 'Still from an ATM camera showing Daniel Voss withdrawing cash.',
    content: `METROPOLITAN POLICE DEPARTMENT
VIDEO ANALYSIS UNIT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ATM CAMERA STILL

Date: September 17, 2024
Time: 19:15:22 (7:15 PM)
Location: First National Bank ATM, 440 Commerce Blvd

[IMAGE DESCRIPTION: A clear, well-lit shot of a white male, late 40s, 
short dark hair, wearing a charcoal gray wool blazer. He is withdrawing 
cash from the machine.]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ANALYSIS:

Subject identified via ATM card usage as Daniel Voss.

★ CRITICAL OBSERVATION:
Voss is wearing a charcoal gray wool blazer/suit jacket. 

Cross-reference with Trace Evidence Report (FOR-007):
Charcoal gray merino wool fibers were found on the victim's desk chair 
and in the hallway leading from the back door. 

This confirms Voss was wearing clothing consistent with the trace 
evidence found at the crime scene, just two hours before the murder.`,
    locked: false,
    keyClues: [
      'Voss pictured wearing a charcoal gray wool blazer at 7:15 PM',
      'Matches the wool fibers found on the victim\'s chair (FOR-007)',
      'Places Voss in the clothing that left the trace evidence',
      'Direct physical link between Voss and the crime scene'
    ],
    date: 'September 17, 2024',
    tags: ['atm', 'voss', 'fibers', 'clothing'],
  },
  {
    id: 'SEC-005',
    title: 'Parking Garage Records — Elena Whitmore',
    category: 'security-location',
    format: 'digital',
    summary: 'RFID access log for the Whitmore residence parking garage.',
    content: `METROPOLITAN POLICE DEPARTMENT
DIGITAL FORENSICS UNIT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

GARAGE DOOR RFID LOG
Location: 742 Elderwood Drive

Date: September 17, 2024

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Whitmore residence uses an RFID tag system for the garage door, 
logging when authorized vehicles enter or exit.

Vehicle 1: 2022 BMW X5 (Elena Whitmore)
Vehicle 2: 2021 Audi A6 (Adrian Whitmore)

LOG:
08:15 AM - Vehicle 2 EXIT
09:10 AM - Vehicle 1 EXIT
12:25 PM - Vehicle 2 ENTER (Adrian returns home)
18:45 PM - Vehicle 1 ENTER
18:55 PM - Vehicle 1 EXIT (Elena leaves for dinner)
21:43 PM - Vehicle 1 ENTER ★ (Elena returns home)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ANALYSIS:

Elena Whitmore's vehicle entered the garage at exactly 21:43 (9:43 PM).
This corroborates the street CCTV (SEC-002).

★ THIS IS THE MOST CRITICAL TIMELINE DISCREPANCY.

Elena arrived home at 9:43 PM.
She did not call 911 until 11:47 PM.

What was she doing in the house for TWO HOURS and FOUR MINUTES 
before calling the police?

Her statement claims she arrived at 11:40 PM. The electronic records 
prove this is a lie.`,
    locked: false,
    keyClues: [
      'Electronic PROOF Elena arrived home at 9:43 PM',
      'Proves her statement of arriving at 11:40 PM is a lie',
      'She was in the house for over 2 hours before calling 911',
      'Provides the window for her evidence tampering (removing the will)'
    ],
    date: 'September 17, 2024',
    tags: ['garage', 'rfid', 'elena', 'timeline', 'lie', 'critical'],
  },
  {
    id: 'SEC-006',
    title: 'Building Access Log — Marcus Hargrove',
    category: 'security-location',
    format: 'digital',
    summary: 'Keycard access logs for Hargrove & Associates office building.',
    content: `METROPOLITAN POLICE DEPARTMENT
DIGITAL FORENSICS UNIT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

BUILDING ACCESS LOG — SUBPOENA RESPONSE
Location: 200 Financial Plaza (Hargrove & Associates)

Date: September 17, 2024
Subject: Marcus Hargrove (Keycard #001)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

08:30 AM - Main Lobby Turnstile (ENTRY)
08:32 AM - Suite 400 Main Doors (ENTRY)
12:15 PM - Suite 400 Main Doors (EXIT)
13:30 PM - Main Lobby Turnstile (ENTRY)
13:32 PM - Suite 400 Main Doors (ENTRY)
22:15 PM - Suite 400 Main Doors (EXIT) ★
22:18 PM - Main Lobby Turnstile (EXIT) ★

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ANALYSIS:

Marcus Hargrove's keycard indicates he was inside the H&A office suite 
continuously from 1:32 PM until 10:15 PM on the night of the murder.

This provides Hargrove with a solid physical alibi for the time of 
the murder (9:00-9:30 PM). He could not have pulled the trigger.

However, phone records (DIG-004) show his personal mobile phone was 
used to communicate with Daniel Voss's burner phone throughout the day, 
including a critical call at 9:35 PM, while Hargrove was supposedly 
working late in his office.

Conclusion: Hargrove orchestrated the murder from his office, using 
his late working hours to establish a physical alibi while directing 
Voss remotely.`,
    locked: false,
    keyClues: [
      'Hargrove was in his office until 10:15 PM',
      'Provides a physical alibi — he is NOT the shooter',
      'He orchestrated it remotely while establishing this alibi',
      'Aligns with the 9:35 PM burner phone call (confirming the hit)'
    ],
    date: 'September 17, 2024',
    tags: ['access-log', 'hargrove', 'alibi', 'conspiracy'],
  },
  {
    id: 'SEC-007',
    title: 'GPS Route Reconstruction Map',
    category: 'security-location',
    format: 'map',
    summary: 'A visual reconstruction of the movements of key individuals on the night of the murder.',
    content: `METROPOLITAN POLICE DEPARTMENT
CRIME ANALYSIS UNIT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ROUTE RECONSTRUCTION (18:00 - 23:00 HRS)

[MAP VISUALIZATION TEXT EQUIVALENT]

VICTIM (Adrian):
- Stationary at 742 Elderwood Drive all evening.

JAMES WHITMORE:
18:00 - Arrives at Elderwood Drive
20:12 - Departs Elderwood Drive
20:25 - Arrives Pete's Bar (Main St) - Remains there

ELENA WHITMORE:
18:55 - Departs Elderwood Drive
19:10 - Arrives Ristorante Bella (Downtown)
21:25 - Departs Ristorante Bella
21:43 - Arrives Elderwood Drive ★ (Does not call 911 until 23:47)

DANIEL VOSS:
20:00 - Departs Hotel
20:15 - Parks on Maple St (leaves phone)
20:20 - 20:40 - Unseen foot approach via alley
21:15 - estimated time of murder
21:30 - stages broken window
21:40 - Departs Maple St in vehicle

MARCUS HARGROVE:
- Stationary at 200 Financial Plaza (Office)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

OVERLAPS & GAPS:

1. James leaves at 8:12 PM. Voss parks at 8:15 PM. They narrowly missed 
   crossing paths.
   
2. Voss departs at 9:40 PM. Elena arrives at 9:43 PM. They also narrowly 
   missed crossing paths.

3. The actual murder window (9:00 - 9:30 PM) is completely clear of 
   everyone EXCEPT Daniel Voss. James was at the bar. Elena was at dinner. 
   Hargrove was at the office.`,
    locked: false,
    keyClues: [
      'Visualizes the entire timeline',
      'Proves Voss is the only one without an alibi during the murder window',
      'Shows how narrowly James, Voss, and Elena missed each other',
      'Confirms the 9:00-9:30 PM murder window fits perfectly'
    ],
    date: 'October 2, 2024',
    tags: ['map', 'gps', 'timeline', 'reconstruction'],
  }
];
