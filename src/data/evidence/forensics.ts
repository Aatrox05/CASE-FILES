import { EvidenceItem } from '@/types';

/**
 * Forensic Evidence (FOR-001 through FOR-010)
 */
export const forensicsEvidence: EvidenceItem[] = [
  {
    id: 'FOR-001',
    title: 'Fingerprint Report — Revolver',
    category: 'forensics',
    format: 'forensic',
    summary: 'Fingerprint analysis of the .38 caliber revolver found in the desk drawer.',
    content: `METROPOLITAN POLICE DEPARTMENT
FORENSIC SCIENCE DIVISION — LATENT PRINT UNIT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

LATENT FINGERPRINT EXAMINATION REPORT

Case: 2024-0917
Lab Case: FP-2024-3892
Examiner: Senior Analyst Patricia Kowalski
Date of Report: September 22, 2024

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ITEM EXAMINED:
Item #8: .38 caliber Smith & Wesson Model 642 revolver
  — Serial #: CDN7842
  — Recovered from top-right desk drawer at crime scene
  — Registered owner: Adrian J. Whitmore

PROCESSING METHOD:
• Cyanoacrylate (superglue) fuming
• Fluorescent dye staining
• High-intensity alternate light source

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

RESULTS:

LATENT PRINTS RECOVERED: 4 identifiable impressions

PRINT #1 — Grip area (right side)
Classification: RIGHT THUMB
Quality: Good (12+ minutiae)
IDENTIFICATION: ★ JAMES A. WHITMORE ★
(Comparison reference: MPD booking record 2019-JW-4421)
Match confidence: POSITIVE IDENTIFICATION

PRINT #2 — Grip area (left side)  
Classification: RIGHT INDEX FINGER
Quality: Fair (8 minutiae)
IDENTIFICATION: ★ JAMES A. WHITMORE ★
Match confidence: POSITIVE IDENTIFICATION

PRINT #3 — Cylinder
Classification: LEFT THUMB
Quality: Good (10+ minutiae)
IDENTIFICATION: ADRIAN J. WHITMORE (victim)
Match confidence: POSITIVE IDENTIFICATION

PRINT #4 — Barrel
Classification: Partial, unclassified
Quality: Poor (4 minutiae)
IDENTIFICATION: INSUFFICIENT FOR IDENTIFICATION

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

NOTABLE ABSENCE:
• NO fingerprints detected on TRIGGER or TRIGGER GUARD
  — Trigger area appears to have been WIPED CLEAN
  — Cyanoacrylate fuming revealed smudge patterns consistent 
    with fabric wiping on trigger and guard area

SHELL CASING (Item #7):
• No identifiable fingerprints
• Surface appears wiped

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PRINT AGE ASSESSMENT:

★ An age assessment of the James Whitmore prints has been 
requested. Fingerprint aging analysis is a specialized 
procedure requiring additional laboratory processing time.

Results will be provided in supplemental report FOR-002.
(Estimated completion: 5-7 business days)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CONCLUSIONS:

1. James A. Whitmore handled the revolver (grip contact, 
   right thumb and index finger)
2. Adrian J. Whitmore (victim) handled the revolver 
   (cylinder contact)
3. The trigger and trigger guard were DELIBERATELY WIPED
4. The shell casing was DELIBERATELY WIPED
5. An additional unidentified partial print was recovered 
   from the barrel (insufficient for ID)

The deliberate wiping of the trigger area is significant — 
it suggests the shooter took steps to remove their prints 
while leaving other existing prints undisturbed.

/s/ Patricia Kowalski, Senior Latent Print Examiner`,
    locked: false,
    keyClues: [
      'James Whitmore\'s fingerprints on the gun grip',
      'Trigger deliberately WIPED — shooter removed only their prints',
      'Existing prints left intact — selective wiping',
      'Shell casing also wiped',
      'Age of James\'s prints unknown — see FOR-002 (locked)'
    ],
    date: 'September 22, 2024',
    tags: ['fingerprints', 'revolver', 'james-whitmore', 'forensic', 'critical'],
  },
  {
    id: 'FOR-002',
    title: 'Fingerprint Aging Analysis — Supplemental Report',
    category: 'forensics',
    format: 'forensic',
    summary: 'Age determination of the fingerprints found on the murder weapon.',
    content: `METROPOLITAN POLICE DEPARTMENT
FORENSIC SCIENCE DIVISION — LATENT PRINT UNIT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SUPPLEMENTAL REPORT — FINGERPRINT AGE ANALYSIS

Case: 2024-0917
Lab Case: FP-2024-3892-SUPP
Examiner: Senior Analyst Patricia Kowalski
Date of Report: September 29, 2024

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ANALYSIS REQUESTED:
Age determination of James A. Whitmore fingerprints 
(Prints #1 and #2) recovered from Item #8 (.38 revolver)

METHOD:
• Gas chromatography–mass spectrometry (GC-MS) analysis 
  of fingerprint residue composition
• Lipid degradation rate analysis
• Amino acid racemization assessment
• Environmental factor adjustment (indoor, climate-controlled)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

RESULTS:

PRINT #1 (Right thumb):
Estimated age: 5-9 DAYS prior to collection
Collection date: September 18, 2024
★ ESTIMATED DEPOSIT DATE: September 9-13, 2024

PRINT #2 (Right index finger):
Estimated age: 5-9 DAYS prior to collection
Collection date: September 18, 2024
★ ESTIMATED DEPOSIT DATE: September 9-13, 2024

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CONCLUSION:

★★★ The James Whitmore fingerprints on the revolver are 
approximately 5-9 DAYS OLD. ★★★

They were deposited approximately September 9-13, 2024 — 
which is 4-8 DAYS BEFORE the murder on September 17, 2024.

This is consistent with casual handling of the weapon 
days before the crime, NOT with firing the weapon on the 
night of the murder.

NOTE: The victim's print (#3 on cylinder) showed a similar 
age profile, suggesting both individuals handled the 
revolver at approximately the same time — possibly during 
the same occasion.

Cross-reference: A family dinner at the Whitmore residence 
was confirmed to have occurred on September 10, 2024 
(see DOC-007). This may explain the contemporaneous 
handling by both Adrian and James Whitmore.

SIGNIFICANCE:
If James Whitmore's prints are 5-9 days old, they cannot 
be used as evidence that he fired the weapon on the night 
of September 17, 2024.

/s/ Patricia Kowalski, Senior Latent Print Examiner`,
    locked: true,
    unlockRequirements: ['FOR-001', 'DOC-007'],
    unlockHint: 'Review the initial fingerprint report and the family photograph to unlock this analysis.',
    keyClues: [
      'James\'s fingerprints are 5-9 DAYS OLD — not from murder night',
      'Prints from ~September 10 — same day as family dinner',
      'Both James and Adrian handled the gun at the same time',
      'James did NOT fire the weapon that night',
      'CLEARS James as the shooter'
    ],
    date: 'September 29, 2024',
    tags: ['fingerprint-aging', 'james-whitmore', 'exonerating', 'key-evidence'],
  },
  {
    id: 'FOR-003',
    title: 'DNA Analysis — Window Glass Fragments',
    category: 'forensics',
    format: 'forensic',
    summary: 'DNA analysis of blood trace found on broken window glass fragments.',
    content: `METROPOLITAN POLICE DEPARTMENT
FORENSIC SCIENCE DIVISION — DNA UNIT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

DNA ANALYSIS REPORT

Case: 2024-0917
Lab Case: DNA-2024-2107
Analyst: Dr. Michael Torres
Date of Report: September 30, 2024

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ITEM EXAMINED:
Item #12: Glass fragments from broken window (CS-003)
  — Exterior fragments collected from ground beneath window
  — Small trace of biological material (possible blood) 
    detected on one exterior fragment edge

ANALYSIS:
• STR (Short Tandem Repeat) analysis — 16 loci
• Amelogenin sex determination

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

RESULTS:

DNA Profile obtained: FULL PROFILE (16/16 loci)
Sex: MALE

Comparison Results:
• Adrian Whitmore (victim)    — EXCLUDED
• Elena Whitmore              — EXCLUDED
• James Whitmore              — EXCLUDED

CODIS Search: NO MATCH in Combined DNA Index System

★ Profile belongs to UNKNOWN MALE INDIVIDUAL

The DNA was deposited as a small blood trace on the cutting 
edge of a glass fragment. This is consistent with the 
individual cutting themselves while handling or breaking 
the glass.

Since the glass fragment was found OUTSIDE (beneath the 
window), and the glass was broken from the inside outward, 
this individual likely handled the glass fragments after 
the window was broken — potentially moving fragments or 
cutting themselves on the broken glass.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

RECOMMENDATION:

Obtain DNA reference samples from any additional persons 
of interest for comparison. The unknown male DNA profile 
is retained in the case evidence file.

UPDATE (October 4, 2024):
Reference sample obtained from Daniel Voss (PI hired by 
Hargrove & Associates — see case notes).
Result: ★ MATCH — Daniel Voss ★
The DNA on the glass fragment belongs to Daniel Voss.

/s/ Dr. Michael Torres, DNA Analyst`,
    locked: false,
    keyClues: [
      'Unknown male DNA on exterior glass fragments',
      'DNA from someone who HANDLED the glass — likely the person who broke it',
      'Glass was broken from inside — this person staged the break-in',
      'Later identified as Daniel Voss',
      'Places Voss at the crime scene'
    ],
    date: 'September 30, 2024 (Updated October 4)',
    tags: ['dna', 'glass', 'voss', 'forensic', 'key-evidence'],
  },
  {
    id: 'FOR-004',
    title: 'Shoe Print Analysis — Exterior',
    category: 'forensics',
    format: 'forensic',
    summary: 'Analysis of shoe impressions found near the rear patio door.',
    content: `METROPOLITAN POLICE DEPARTMENT
FORENSIC SCIENCE DIVISION — IMPRESSION EVIDENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SHOE PRINT ANALYSIS REPORT

Case: 2024-0917
Lab Case: IMP-2024-0744
Analyst: Jennifer Park

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ITEM EXAMINED:
Electrostatic dust prints lifted from:
• Rear patio concrete (2 impressions)
• Dining room hardwood floor (1 partial impression)
• Hallway (1 partial impression)

RESULTS:

IMPRESSION A (Patio — entering):
• Size: US Men's 11
• Pattern: Nike Air Max outsole pattern
• Wear: Moderate, right heel more worn
• Direction: Moving FROM patio TOWARD back door

IMPRESSION B (Patio — exiting):
• Size: US Men's 11
• Pattern: Nike Air Max outsole pattern (same shoe as A)
• Direction: Moving FROM back door TOWARD yard/alley

IMPRESSION C (Dining room — partial):
• Consistent with same shoe as A and B
• Direction: Toward hallway

IMPRESSION D (Hallway — partial):
• Consistent with same shoe as A and B
• Direction: Toward home office

COMPARISON:
• Adrian Whitmore: Size 10, different shoe type — EXCLUDED
• Elena Whitmore: Size 7 women's — EXCLUDED
• James Whitmore: Size 9.5 — EXCLUDED by size

★ Shoe prints are from UNIDENTIFIED individual, men's size 11, 
  wearing Nike Air Max sneakers

PATH RECONSTRUCTION:
The prints indicate someone entered through the back patio door, 
walked through the dining room and hallway toward the home office, 
and later exited the same way through the back patio toward the 
rear yard/alley.

NOTE: No corresponding shoe prints found near the broken window.

/s/ Jennifer Park, Impression Evidence Examiner`,
    locked: false,
    keyClues: [
      'Size 11 Nike shoes — unknown person entered through back door',
      'Path: patio → dining room → hallway → office → back out',
      'No shoe prints near broken window — confirms window is staged',
      'Matches Voss (later confirmed size 11)',
      'James excluded by shoe size (9.5)'
    ],
    date: 'September 25, 2024',
    tags: ['shoe-prints', 'back-door', 'entry-exit', 'forensic'],
  },
  {
    id: 'FOR-005',
    title: 'Glass Fragment Trajectory Analysis',
    category: 'forensics',
    format: 'forensic',
    summary: 'Scientific analysis of the broken window glass distribution pattern.',
    content: `METROPOLITAN POLICE DEPARTMENT
FORENSIC SCIENCE DIVISION — PHYSICAL EVIDENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

GLASS FRACTURE ANALYSIS REPORT

Case: 2024-0917
Lab Case: PE-2024-1193
Analyst: Dr. Robert Kim

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SUBJECT: Analysis of broken window glass from north wall 
of home office at 742 Elderwood Drive.

EVIDENCE EXAMINED:
• 47 glass fragments recovered from exterior ground
• 3 glass fragments recovered from interior floor
• Remaining glass in window frame
• Window frame and lock mechanism

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

FINDINGS:

1. GLASS DISTRIBUTION:
   — Exterior: 47 fragments (94%)
   — Interior: 3 fragments (6%)
   
   ★ In a typical exterior-to-interior break (someone breaking 
   in from outside), approximately 80-90% of glass falls INWARD.
   
   ★ The INVERSE distribution (94% exterior) is characteristic 
   of an INTERIOR-TO-EXTERIOR break — the window was broken 
   from INSIDE the room.

2. FRACTURE PATTERN:
   — Radial fractures originate from a single impact point
   — Impact point is on the INTERIOR surface of the glass
   — Conchoidal fracture marks confirm force applied from inside
   — Impact consistent with a blunt object strike (not projectile)

3. WINDOW LOCK:
   — Lock mechanism was in the LOCKED position
   — Lock is intact and functional
   — The window was locked when it was broken
   — This is inconsistent with someone breaking in from outside 
     (they could not have locked the window behind them)

4. GLASS FRAGMENT SIZE:
   — Fragments are relatively uniform in size
   — No small "dice" pattern associated with tempered glass
   — Standard single-pane window glass

5. TRACE EVIDENCE ON GLASS:
   — Small blood trace on exterior fragment edge (see FOR-003)
   — No fingerprints on glass fragments
   — No fabric impressions

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

★★★ CONCLUSION ★★★

The physical evidence CONCLUSIVELY demonstrates that the 
window was broken from INSIDE the residence, not from outside.

The glass distribution, fracture pattern, conchoidal marks, 
and locked window mechanism all independently confirm this 
conclusion.

This finding is INCONSISTENT with a break-in through this 
window. The window breakage appears to be STAGED to simulate 
a forced entry that did not occur.

The actual entry point was likely the unlocked rear patio 
door (see CS-004 and FOR-004 shoe print analysis).

/s/ Dr. Robert Kim, Physical Evidence Examiner`,
    locked: false,
    keyClues: [
      'Window CONCLUSIVELY broken from inside — STAGED',
      '94% of glass outside — opposite of break-in pattern',
      'Window was LOCKED when broken — can\'t lock from outside',
      'No fingerprints — person wore gloves',
      'The "burglary" is fake — confirms staging'
    ],
    date: 'September 26, 2024',
    tags: ['glass', 'window', 'staging', 'break-in', 'critical', 'key-evidence'],
  },
  {
    id: 'FOR-006',
    title: 'Gunshot Residue (GSR) Analysis',
    category: 'forensics',
    format: 'forensic',
    summary: 'Gunshot residue testing results for persons of interest.',
    content: `METROPOLITAN POLICE DEPARTMENT
FORENSIC SCIENCE DIVISION — TRACE EVIDENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

GUNSHOT RESIDUE ANALYSIS REPORT

Case: 2024-0917
Lab Case: GSR-2024-0561
Analyst: Maria Gonzalez

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SUBJECTS TESTED:

1. ELENA WHITMORE (spouse of victim)
   Hands swabbed at: 00:45 AM, September 18, 2024
   (~1 hour after 911 call)
   
   Left hand: NEGATIVE for GSR
   Right hand: NEGATIVE for GSR
   Clothing: Not tested (she changed clothes — see police notes)
   
   ★ NOTE: Elena Whitmore stated she changed from her dinner 
   outfit into "comfortable clothes" before police arrived. 
   Original clothing not preserved for testing.

2. JAMES WHITMORE (brother of victim)
   Hands swabbed at: 02:15 AM, September 18, 2024
   (contacted and located at his residence)
   
   Left hand: NEGATIVE for GSR
   Right hand: NEGATIVE for GSR
   Clothing: NEGATIVE for GSR

3. ADRIAN WHITMORE (victim — deceased)
   Hands swabbed at scene: 00:25 AM
   
   Left hand: NEGATIVE for GSR
   Right hand: NEGATIVE for GSR
   
   NOTE: Negative GSR on victim's hands EXCLUDES self-inflicted 
   gunshot. Victim did not fire the weapon.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

IMPORTANT CAVEATS:

• GSR can be removed by washing hands or handling certain 
  materials
• GSR persistence is typically 4-6 hours on unwashed hands
• Elena Whitmore's test was conducted ~1 hour after her 911 
  call, but the actual time of death may have been 2+ hours 
  earlier, giving time for GSR dissipation or hand washing
• The shooter may have worn gloves (consistent with wiped 
  trigger — see FOR-001)

★ Elena changed clothes before police arrived — original 
  outfit was not preserved. This is either innocent behavior 
  or deliberate evidence alteration.

/s/ Maria Gonzalez, Trace Evidence Analyst`,
    locked: false,
    keyClues: [
      'Victim has NO GSR — did not fire the weapon (not suicide)',
      'Elena negative but she changed clothes before police arrived',
      'James negative — consistent with not being the shooter',
      'Shooter likely wore gloves (consistent with wiped trigger)',
      'Elena changing clothes is suspicious'
    ],
    date: 'September 22, 2024',
    tags: ['gsr', 'gunshot-residue', 'elena', 'james', 'forensic'],
  },
  {
    id: 'FOR-007',
    title: 'Fiber Analysis — Home Office',
    category: 'forensics',
    format: 'forensic',
    summary: 'Fiber evidence collected from the crime scene.',
    content: `METROPOLITAN POLICE DEPARTMENT
FORENSIC SCIENCE DIVISION — TRACE EVIDENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

FIBER ANALYSIS REPORT

Case: 2024-0917
Lab Case: TE-2024-0983
Analyst: Dr. Amanda Liu

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

FIBERS RECOVERED:

SAMPLE A — From victim's desk chair (back rest):
• Material: Wool
• Color: Charcoal gray
• Quality: High-grade merino wool
• Consistent with: Premium men's suit jacket or blazer
• NOT consistent with victim's clothing (cotton dress shirt)
• NOT consistent with any fabric in the room

SAMPLE B — From hallway carpet (between dining room and office):
• Material: Wool
• Color: Charcoal gray
• Microscopic comparison: CONSISTENT with Sample A
• Same source garment probable

SAMPLE C — From dining room near back door:
• Material: Cotton
• Color: Black
• Consistent with: T-shirt or casual top
• Generic — insufficient for specific identification

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ANALYSIS:

The charcoal gray merino wool fibers (Samples A and B) are 
notable because:

1. They are NOT from the victim's clothing
2. They trace a path from the dining room (near back door) 
   through the hallway to the victim's desk chair
3. The wool quality suggests an expensive garment — a 
   professional suit or blazer

Cross-reference opportunity: Compare with wardrobes of 
persons of interest, particularly anyone known to wear 
premium business attire.

★ NOTE: Marcus Hargrove, senior partner at Hargrove & 
Associates, is frequently photographed in charcoal and 
navy suits. If Hargrove or someone from his office visited 
the Whitmore residence, these fibers could be linked.

However, the fibers could also have been transferred 
indirectly (secondary transfer) from furniture, car seats, 
or other surfaces.

/s/ Dr. Amanda Liu, Trace Evidence Analyst`,
    locked: false,
    keyClues: [
      'Premium wool fibers trace path from back door to victim\'s chair',
      'Fibers consistent with expensive suit — not victim\'s clothing',
      'Path matches the shoe print path (back door → office)',
      'Could link to Hargrove or someone from his office',
      'Suggests killer wore professional clothing'
    ],
    date: 'September 28, 2024',
    tags: ['fiber', 'wool', 'hargrove', 'trace-evidence', 'forensic'],
  },
  {
    id: 'FOR-008',
    title: 'Blood Spatter Analysis',
    category: 'forensics',
    format: 'forensic',
    summary: 'Blood spatter pattern analysis from the crime scene.',
    content: `METROPOLITAN POLICE DEPARTMENT
FORENSIC SCIENCE DIVISION — BLOODSTAIN PATTERN ANALYSIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Case: 2024-0917
Analyst: Lt. David Park, Bloodstain Pattern Expert

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

OBSERVATIONS:

1. BLOOD ON DESK SURFACE:
   — Pooling beneath victim's chest/head area
   — Consistent with gravitational flow from chest wound 
     while victim slumped forward
   — Blood has soaked into papers on desk

2. BACK SPATTER (Behind victim):
   — Fine mist-like spatter on desk chair back
   — Droplets: <1mm diameter
   — Pattern consistent with back spatter from close-range 
     gunshot (entrance wound side)
   — ★ Back spatter is on the CHAIR, not on a wall — 
     confirms victim was seated in the chair

3. FORWARD SPATTER:
   — Medium-velocity spatter on wall behind desk (north wall)
   — Droplets: 1-3mm
   — Directionality: Consistent with forward movement of blood 
     following bullet exit through posterior chest

4. ABSENCE OF SPATTER:
   — No blood on window area (north wall, left side)
   — No blood on floor between desk and door
   — No blood trails
   — No drag marks
   — ★ No blood on or near the broken window — the window 
     was broken AFTER the shooting (blood had already settled)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CONCLUSION:

The victim was seated and stationary when shot. The shooter 
was standing. There was no movement by the victim after the 
shot. Death was rapid (consistent with aortic laceration).

The absence of blood near the broken window is significant — 
it confirms the window was broken AFTER the blood had settled, 
supporting the theory that the window breakage was staged 
AFTER the shooting.

/s/ Lt. David Park, BPA`,
    locked: false,
    keyClues: [
      'Victim was seated when shot — confirms execution-style',
      'No blood near broken window — window broken AFTER shooting',
      'Confirms staging timeline: shot first, then staged burglary',
      'No blood trails — victim didn\'t move after shot',
      'Rapid death consistent with aortic laceration'
    ],
    date: 'September 24, 2024',
    tags: ['blood-spatter', 'forensic', 'staging', 'timeline'],
  },
  {
    id: 'FOR-009',
    title: 'Safe Examination — Tool Mark Analysis',
    category: 'forensics',
    format: 'forensic',
    summary: 'Analysis of scratch marks and tool impressions on the home office safe.',
    content: `METROPOLITAN POLICE DEPARTMENT
FORENSIC SCIENCE DIVISION — TOOL MARK ANALYSIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Case: 2024-0917
Lab Case: TM-2024-0412

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ITEM EXAMINED:
Floor-mounted safe in home office closet
Brand: Liberty Safe, Model: HDX-250
Combination lock (4-digit)

OBSERVATIONS:

1. SAFE WAS FOUND OPEN at crime scene
   — Door ajar approximately 6 inches
   — Combination lock dial in unlocked position

2. SCRATCH MARKS:
   — Fresh scratches on safe door surface near lock dial
   — Consistent with frantic turning of combination dial
   — Also consistent with fingernail scratches
   — Scratches are FRESH (bright metal exposed, no oxidation)

3. INTERIOR:
   — Several document folders present
   — An empty document sleeve with label: "WILL & TESTAMENT"
   — Cash: $4,200 in mixed bills (untouched)
   — Jewelry box containing Elena Whitmore's jewelry (untouched)
   — Two USB drives (collected for analysis)

4. COMBINATION:
   — Elena Whitmore provided the combination: 1-4-0-2
   — Combination verified as functional
   — No signs of forced entry to the safe
   — Safe was opened using the correct combination

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

★ KEY FINDING:

The document sleeve labeled "WILL & TESTAMENT" is EMPTY.

Elena Whitmore stated the safe contained "just jewelry 
and some cash." She did not mention a will.

However, attorney Nathan Cross (Elena's divorce attorney) 
confirmed that Adrian Whitmore had a will that was kept 
in a home safe.

The will is MISSING from the safe. The cash and jewelry 
were not taken.

Someone opened the safe using the combination (no forced 
entry) and removed ONLY the will.

★ The safe combination (1402) corresponds to a date — 
  possibly a birthday or anniversary.

/s/ Tool Mark Analysis Unit`,
    locked: false,
    keyClues: [
      'Will is MISSING from the safe',
      'Cash and jewelry NOT taken — only the will removed',
      'Safe opened with correct combination — no forced entry',
      'Elena claimed safe had "just jewelry and cash" — lied about will',
      'Fresh scratches suggest frantic/hurried access',
      'Combination 1402 — Easter egg (birthday)'
    ],
    date: 'September 22, 2024',
    tags: ['safe', 'will', 'elena', 'missing-document', 'key-evidence'],
    hasEasterEgg: true,
  },
  {
    id: 'FOR-010',
    title: 'Ballistics Report',
    category: 'forensics',
    format: 'forensic',
    summary: 'Ballistic analysis matching the recovered bullet to the revolver.',
    content: `METROPOLITAN POLICE DEPARTMENT
FORENSIC SCIENCE DIVISION — FIREARMS & BALLISTICS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

BALLISTICS REPORT

Case: 2024-0917
Lab Case: BAL-2024-1857
Examiner: Sgt. Thomas Walsh

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ITEMS EXAMINED:

Item #8: Smith & Wesson Model 642 revolver
  Serial: CDN7842
  Caliber: .38 Special
  Barrel: 1.875 inches
  Registered to: Adrian J. Whitmore
  Purchase date: March 2019
  
  Condition at recovery:
  — One (1) round discharged
  — Four (4) live rounds remaining
  — Loaded with Winchester .38 Special 130gr FMJ
  — Weapon in functional condition

Item #7: Shell casing from crime scene floor
  — .38 Special, Winchester headstamp
  — Consistent with ammunition in revolver

Item #ME-1: Deformed projectile recovered during autopsy
  — .38 caliber, copper-jacketed

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ANALYSIS:

1. PROJECTILE COMPARISON:
   Test-fired rounds from Item #8 compared to Item #ME-1.
   
   RESULT: ★ MATCH ★
   
   The projectile recovered from the victim was fired from 
   the Smith & Wesson Model 642 revolver (Item #8).
   Rifling characteristics, land and groove impressions 
   match with sufficient agreement for positive identification.

2. SHELL CASING:
   Consistent with .38 Special Winchester FMJ — same 
   ammunition loaded in the revolver. 
   (Note: Revolvers do not automatically eject casings. 
   This casing was separately placed at the scene or 
   fell when the cylinder was opened.)

3. WEAPON FUNCTIONALITY:
   The revolver is in full working order. Trigger pull 
   measured at 11.5 lbs (double-action), 4.2 lbs (single-
   action). No malfunctions during test firing.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

★ INVESTIGATOR NOTE:

The presence of a shell casing on the floor is UNUSUAL 
for a revolver. Unlike semi-automatic pistols, revolvers 
retain spent casings in the cylinder.

For this casing to be on the floor, someone would have had to:
a) Open the cylinder after firing, OR
b) Manually extract and drop the casing

This suggests the shooter may have opened the cylinder 
(possibly to check the weapon or as part of staging) and 
a casing fell out or was dropped.

/s/ Sgt. Thomas Walsh, Firearms Examiner`,
    locked: false,
    keyClues: [
      'Bullet came from victim\'s own revolver — killer used victim\'s gun',
      'Shell casing on floor unusual for revolver — cylinder was opened',
      'Killer may have opened cylinder (checking/staging)',
      'Weapon registered to victim — purchased March 2019',
      'Killer used the victim\'s own weapon from his desk drawer'
    ],
    date: 'September 25, 2024',
    tags: ['ballistics', 'revolver', 'bullet', 'weapon', 'forensic'],
  },
];
