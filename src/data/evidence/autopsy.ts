import { EvidenceItem } from '@/types';

/**
 * Autopsy & Medical Evidence (MED-001 through MED-005)
 */
export const autopsyEvidence: EvidenceItem[] = [
  {
    id: 'MED-001',
    title: 'Autopsy Report — Dr. Adrian Whitmore',
    category: 'autopsy-medical',
    format: 'document',
    summary: 'Official autopsy report detailing cause of death, injuries, and preliminary findings.',
    content: `OFFICE OF THE CHIEF MEDICAL EXAMINER
COUNTY OF RIVERSIDE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

AUTOPSY REPORT
CONFIDENTIAL — LAW ENFORCEMENT ONLY

Case Number: ME-2024-4471
MPD Case: 2024-0917

DECEDENT INFORMATION:
Name: WHITMORE, Adrian James
Age: 52 years
Sex: Male
Race: Caucasian
Height: 5'11" (180 cm)
Weight: 187 lbs (85 kg)
Date of Birth: April 3, 1972

CIRCUMSTANCES:
Body discovered by spouse, Elena Whitmore, on September 17, 2024 at 
approximately 11:45 PM. Found seated at desk in home office with apparent 
gunshot wound to chest. 911 called at 11:47 PM.

Body examined in situ by CSI team at 00:15 AM, September 18, 2024.
Body transported to ME office at 02:30 AM.
Autopsy performed: September 18, 2024, 08:00 AM.

EXAMINING PHYSICIAN: Dr. Sarah Chen, M.D., Chief Medical Examiner

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

EXTERNAL EXAMINATION:

Body received in standard body bag, sealed with MPD evidence tape 
(seal intact). Body clothed in:
• Blue dress shirt (bloodstained, single defect anterior chest)
• Gray wool trousers
• Black leather belt
• Black dress socks
• No shoes (shoes recovered at scene beneath desk)
• Rolex Submariner wristwatch on left wrist (running, correct time)
• Wedding band, gold, left ring finger

Rigor mortis: FULLY ESTABLISHED at time of autopsy
Lividity: Fixed, anterior distribution consistent with forward-slumped position

WOUNDS:
1. GUNSHOT WOUND — ENTRANCE
   Location: Left anterior chest, 3 cm left of midline, 
   at level of 4th intercostal space
   Characteristics:
   — Round defect, 9mm diameter
   — Marginal abrasion ring, concentric, 2mm width
   — Soot deposits present around wound margins
   — Stippling pattern extending 4 cm from wound center
   — Seared/blackened skin margins
   
   INTERPRETATION: Contact to near-contact range gunshot wound.
   The soot deposition and searing indicate the muzzle was within 
   6 inches of the body at time of discharge.

2. GUNSHOT WOUND — EXIT
   Location: Left posterior chest, 5 cm left of spine, 
   at level of 8th rib
   Characteristics:
   — Irregular/stellate defect, 14mm greatest dimension
   — Everted wound margins
   — No soot or stippling

WOUND TRACK:
Entry → left lung (perforating) → descending aorta (lacerating) → 
exit through posterior chest wall.

CAUSE OF DEATH: Gunshot wound to chest with laceration of 
descending aorta and perforation of left lung.

MANNER OF DEATH: HOMICIDE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ESTIMATED TIME OF DEATH:

Based on body temperature, rigor mortis progression, and 
lividity findings:

Core body temperature at scene (rectal): 92.4°F (33.6°C)
Ambient room temperature at scene: 81°F (27.2°C)
Standard cooling rate: ~1.5°F per hour (modified Henssge nomogram)

★ NOTE: Ambient temperature of 81°F is notably ELEVATED for a 
residence in September (outdoor temp was 68°F per weather report). 
The high ambient temperature SLOWS body cooling and would result 
in a HIGHER core temperature reading than expected for the actual 
time elapsed since death.

Using standard calculation with 81°F ambient:
Estimated time of death: 10:00 PM – 11:30 PM (September 17, 2024)

★★ IMPORTANT CAVEAT: If the ambient temperature was artificially 
elevated AFTER death (e.g., thermostat adjusted), the actual time 
of death could be SIGNIFICANTLY EARLIER than estimated above. 
A lower ambient temperature during the actual cooling period 
would shift the estimate earlier.

See separate body temperature analysis worksheet (MED-003).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

INTERNAL EXAMINATION:
[Standard organ examination findings — no significant natural disease]
Heart: 380 grams, no coronary artery disease
Lungs: Left lung lacerated by bullet track, hemorrhagic
Brain: 1,420 grams, no abnormalities
Liver: 1,650 grams, no cirrhosis
Kidneys: Normal

TOXICOLOGY: See separate report (MED-002)

EVIDENCE COLLECTED:
• Projectile (recovered from soft tissue near exit wound — deformed)
  — Transferred to MPD Ballistics (see FOR-010)
• Gunshot residue swabs: Both hands
• Blood samples: Toxicology, DNA reference
• Fingernail scrapings: Both hands (no foreign material)
• Hair samples: Head, reference

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SUMMARY:

Adrian Whitmore, a 52-year-old male, died of a single gunshot wound 
to the left chest. The wound track perforated the left lung and 
lacerated the descending aorta, causing fatal hemorrhage. Death 
would have occurred within 1-3 minutes of the gunshot.

The contact-to-near-contact range of the wound indicates the 
shooter was directly in front of and very close to the victim. 
This is inconsistent with a shooting during a struggle or from 
across the room.

No defensive wounds observed. No signs of physical altercation.
Fingernail scrapings negative for foreign material.

/s/ Dr. Sarah Chen, M.D.
Chief Medical Examiner
September 18, 2024`,
    locked: false,
    keyClues: [
      'Contact-to-near-contact range — shooter was very close',
      'High ambient temperature (81°F) may have affected TOD estimate',
      'If thermostat was raised AFTER death, TOD could be much earlier',
      'No defensive wounds — victim didn\'t fight back',
      'Death in 1-3 minutes — couldn\'t call for help',
      'No foreign material under fingernails'
    ],
    date: 'September 18, 2024',
    tags: ['autopsy', 'cause-of-death', 'time-of-death', 'medical', 'critical'],
  },
  {
    id: 'MED-002',
    title: 'Toxicology Report — Dr. Adrian Whitmore',
    category: 'autopsy-medical',
    format: 'document',
    summary: 'Toxicology screening results from the autopsy.',
    content: `OFFICE OF THE CHIEF MEDICAL EXAMINER
TOXICOLOGY LABORATORY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

TOXICOLOGY REPORT

ME Case: ME-2024-4471
Decedent: WHITMORE, Adrian James
Specimens Received: September 18, 2024
Report Date: September 23, 2024

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SPECIMENS ANALYZED:
• Heart blood (gray-top tube)
• Peripheral blood — femoral (gray-top tube)
• Urine
• Vitreous humor
• Gastric contents

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

RESULTS:

BLOOD ALCOHOL: 0.00 g/dL (NEGATIVE)

DRUG SCREEN (Immunoassay):
• Amphetamines ............... NEGATIVE
• Barbiturates ............... NEGATIVE
• Benzodiazepines ............ NEGATIVE
• Cannabinoids ............... NEGATIVE
• Cocaine metabolite ......... NEGATIVE
• Opiates .................... NEGATIVE
• Phencyclidine .............. NEGATIVE
• Methadone .................. NEGATIVE
• Fentanyl ................... NEGATIVE

CONFIRMATORY TESTING (GC-MS):
• No drugs or metabolites detected

CARBON MONOXIDE: 1.2% (within normal range for non-smoker)

CAFFEINE: Detected (consistent with recent coffee consumption)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

INTERPRETATION:

Toxicology screening is NEGATIVE for alcohol and all tested 
drug classes. The decedent was not under the influence of any 
impairing substances at the time of death.

Caffeine detection is consistent with the half-consumed coffee 
mug found at the scene.

/s/ Dr. R. Vasquez, Toxicology Laboratory Director`,
    locked: false,
    keyClues: [
      'Victim was completely sober — clear-headed when killed',
      'No drugging or sedation — victim was alert',
      'Caffeine confirms the coffee at the scene'
    ],
    date: 'September 23, 2024',
    tags: ['toxicology', 'medical', 'drugs', 'alcohol'],
  },
  {
    id: 'MED-003',
    title: 'Body Temperature Analysis Worksheet',
    category: 'autopsy-medical',
    format: 'forensic',
    summary: 'Detailed body temperature cooling analysis with calculations showing estimated time of death.',
    content: `OFFICE OF THE CHIEF MEDICAL EXAMINER
BODY TEMPERATURE ANALYSIS WORKSHEET
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ME Case: ME-2024-4471
Decedent: WHITMORE, Adrian James
Analyst: Dr. Sarah Chen, M.D.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

RAW DATA:

Core body temperature (rectal) at scene: 92.4°F (33.6°C)
  — Measured at: 00:20 AM, September 18, 2024

Second temperature reading: 91.8°F (33.2°C)
  — Measured at: 01:45 AM, September 18, 2024

Normal body temperature assumed: 98.6°F (37.0°C)

Ambient room temperature (thermostat reading): 81°F (27.2°C)
  ★ NOTE: Thermostat was SET to 82°F
  ★ NOTE: Typical residential setting for September would be 68-72°F
  ★ See MISC-003 for thermostat log

Body weight: 187 lbs (85 kg)
Body habitus: Average build, clothed
Body position: Seated, slumped forward

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CALCULATION A — Using recorded ambient temp (81°F):

Temperature drop: 98.6 - 92.4 = 6.2°F
Cooling rate at 81°F ambient: ~0.8°F per hour
  (reduced rate due to high ambient temperature and clothing)

Estimated hours since death: 6.2 / 0.8 = ~7.75 hours
Time of measurement: 00:20 AM → Estimated TOD: ~4:35 PM

★ THIS ESTIMATE SEEMS TOO EARLY.

However, body weight and clothing modify the rate. Using Henssge 
nomogram with corrective factor of 1.1 for clothed body:

Adjusted estimate: 6.2 / (0.8 × 1.1) = ~7.0 hours
Adjusted TOD: ~5:20 PM

★ STILL SEEMS TOO EARLY — Victim was known to be alive at 8:50 PM 
  (phone call to Lisa Pham confirmed)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CALCULATION B — Using NORMAL ambient temp (68°F):

If the room was at a normal 68°F for most of the cooling period 
and the thermostat was only raised to 82°F at some point AFTER death:

Temperature drop: 98.6 - 92.4 = 6.2°F
Cooling rate at 68°F ambient: ~1.5°F per hour (standard)
Corrective factor for clothed body: 1.1

Estimated hours since death: 6.2 / (1.5 × 1.1) = ~3.8 hours
Time of measurement: 00:20 AM → Estimated TOD: ~8:35 PM

But the victim was alive at 8:50 PM (confirmed phone call).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

★★★ CALCULATION C — HYBRID MODEL ★★★

If the room was at 68°F at time of death and the thermostat was 
changed to 82°F approximately 15-20 minutes after death:

Phase 1 (first ~20 min at 68°F):
  Drop of ~0.5°F (initial plateau phase + normal ambient)

Phase 2 (remaining period at rising to 81°F):
  Reduced cooling rate as room heated up
  
This hybrid model suggests:

  ★ ESTIMATED TIME OF DEATH: 9:00 PM – 9:30 PM ★

This is consistent with:
  — Last known alive: 8:50 PM (phone call to Lisa Pham)
  — Death within 10-40 minutes of last call
  — Someone changed thermostat at ~9:20 PM (see MISC-003)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CONCLUSION:

The initial estimate of 10:00 PM – 11:30 PM was based on the 
recorded ambient temperature of 81°F. However, if the thermostat 
was deliberately raised after death to interfere with TOD 
estimation, the actual time of death is likely:

  ★ 9:00 PM – 9:30 PM (September 17, 2024) ★

This represents a SIGNIFICANT discrepancy of approximately 
1-2 hours from the initially reported window.

RECOMMENDATION: Cross-reference with thermostat data log 
(MISC-003) and security system timestamps (SEC-001).

/s/ Dr. Sarah Chen, M.D.
Chief Medical Examiner`,
    locked: false,
    keyClues: [
      'TRUE time of death is 9:00-9:30 PM, not 10:00-11:30 PM',
      'Thermostat was deliberately raised to obscure TOD',
      'Someone changed thermostat at ~9:20 PM — the killer',
      'Last known alive at 8:50 PM — death within 10-40 min',
      'Two-hour gap between actual death and 911 call'
    ],
    date: 'September 18, 2024',
    tags: ['body-temperature', 'time-of-death', 'critical', 'thermostat', 'key-evidence'],
  },
  {
    id: 'MED-004',
    title: 'Wound Distance Analysis',
    category: 'autopsy-medical',
    format: 'forensic',
    summary: 'Forensic analysis of the gunshot wound characteristics indicating shooting distance.',
    content: `OFFICE OF THE CHIEF MEDICAL EXAMINER
WOUND DISTANCE ANALYSIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ME Case: ME-2024-4471
Analysis: Gunshot Wound Distance Determination

WOUND CHARACTERISTICS:
• Entrance wound: 9mm circular defect
• Marginal abrasion ring: 2mm, concentric
• Soot deposits: PRESENT around wound margins
• Stippling/tattooing: PRESENT, extending 4cm from wound center
• Searing of skin margins: PRESENT
• Muzzle contusion: ABSENT (not a hard-contact wound)

DISTANCE CLASSIFICATION:

Based on the combination of soot, stippling, and searing:

CLOSE RANGE / NEAR-CONTACT: 2-6 inches (5-15 cm)

This determination is based on:
1. Soot deposits indicate muzzle within 12 inches
2. Dense stippling pattern at 4cm radius indicates <6 inches
3. Searing confirms very close proximity
4. Absence of muzzle contusion rules out hard contact

TRAJECTORY:
• Slightly downward angle (15-20 degrees)
• Left-to-right deviation: minimal (nearly straight)
• Consistent with shooter STANDING directly in front of 
  SEATED victim

INTERPRETATION:

The shooter was standing approximately 3-6 inches from the 
victim's chest. The downward trajectory is consistent with a 
standing shooter firing at a seated victim. 

This range is INCONSISTENT with:
• Self-inflicted wound (typical contact or near-contact with 
  muzzle imprint — not seen here)
• Shooting during a struggle (would show variable angles)
• Defensive shooting by the victim (wrong trajectory)
• Shooting from across the room (no soot/stippling at distance)

The evidence indicates a deliberate, close-range shooting where 
the victim was seated and the shooter stood directly before them.
The victim likely knew the shooter was present and may not have 
perceived an immediate threat until the moment of the shooting.

/s/ Dr. Sarah Chen, M.D.`,
    locked: false,
    keyClues: [
      'Shooter stood directly in front of seated victim',
      'Very close range (3-6 inches)',
      'Not self-inflicted — no muzzle contact',
      'Victim may have known shooter was present',
      'No struggle — deliberate execution-style'
    ],
    date: 'September 18, 2024',
    tags: ['wound-analysis', 'shooting-distance', 'forensic', 'trajectory'],
  },
  {
    id: 'MED-005',
    title: 'Stomach Contents Analysis',
    category: 'autopsy-medical',
    format: 'document',
    summary: 'Analysis of the victim\'s stomach contents to help establish timeline.',
    content: `OFFICE OF THE CHIEF MEDICAL EXAMINER
GASTRIC CONTENTS ANALYSIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ME Case: ME-2024-4471
Decedent: WHITMORE, Adrian James

STOMACH CONTENTS:

Volume: Approximately 150 mL of partially digested food material

Identifiable components:
• Pasta fragments (partially digested)
• Leafy green vegetable material (salad)
• Bread fragments
• Red sauce residue
• Small amount of liquid (water/coffee)

Digestion state: MODERATE
— Food recognizable but significantly broken down
— Consistent with 2-3 hours post-meal

INTERPRETATION:

Based on the degree of gastric digestion, the victim consumed 
a meal approximately 2-3 hours before death.

Cross-referencing with known information:
— Elena Whitmore had a dinner reservation at Ristorante Bella 
  at 7:00 PM (see MISC-008). She stated Adrian "ate at home."
— Italian-style meal components (pasta, salad, bread) are 
  consistent with a home-prepared or delivered dinner
— If dinner was consumed at approximately 6:30-7:00 PM, 
  the 2-3 hour digestion timeline places death at 
  approximately 8:30 PM – 10:00 PM

This is CONSISTENT with the revised TOD estimate of 
9:00 PM – 9:30 PM (see MED-003).

/s/ Dr. Sarah Chen, M.D.`,
    locked: false,
    keyClues: [
      'Dinner eaten around 6:30-7:00 PM',
      'Death 2-3 hours after dinner — supports 9:00-9:30 PM TOD',
      'Italian food — Elena claims he "ate at home"',
      'Confirms revised timeline, not the 11:30 PM estimate'
    ],
    date: 'September 18, 2024',
    tags: ['stomach-contents', 'timeline', 'medical', 'digestion'],
  },
];
