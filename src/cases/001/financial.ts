import { EvidenceItem } from '@/types';

/**
 * Financial Evidence (FIN-001 through FIN-008)
 */
export const financialEvidence: EvidenceItem[] = [
  {
    id: 'FIN-001',
    title: 'Bank Statements — Adrian Whitmore (Personal)',
    category: 'financial',
    format: 'financial',
    summary: 'Adrian Whitmore\'s personal bank account statements for August-September 2024.',
    content: `FIRST NATIONAL BANK
ACCOUNT STATEMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Account Holder: Adrian J. Whitmore
Account: ****4782 (Checking)
Period: August 1 — September 17, 2024

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CHECKING ACCOUNT:
Opening Balance: $34,218.55

TRANSACTIONS:

DATE     | DESCRIPTION              | AMOUNT     | BALANCE
---------|--------------------------|------------|----------
Aug 2    | DIRECT DEPOSIT-Whitmore  | +$8,500.00 | $42,718.55
         | & Pham Consulting        |            |
Aug 5    | MORTGAGE-742 Elderwood   | -$3,200.00 | $39,518.55
Aug 8    | VERIZON WIRELESS         | -$189.00   | $39,329.55
Aug 10   | WHOLE FOODS MARKET       | -$342.15   | $38,987.40
Aug 15   | DIRECT DEPOSIT           | +$8,500.00 | $47,487.40
Aug 18   | TRANSFER TO SAVINGS      | -$3,000.00 | $44,487.40
Aug 20   | AMAZON                   | -$67.99    | $44,419.41
Aug 22   | SMITH & WESSON (ammo)    | -$45.00    | $44,374.41
Sep 1    | DIRECT DEPOSIT           | +$8,500.00 | $52,874.41
Sep 3    | MORTGAGE                 | -$3,200.00 | $49,674.41
Sep 5    | HARGROVE & ASSOCIATES    | +$12,000.00| $61,674.41
         | (consulting fee)         |            |
Sep 8    | TRANSFER TO SAVINGS      | -$5,000.00 | $56,674.41
Sep 10   | GROCERY/WINE             | -$187.50   | $56,486.91
Sep 12   | ★ SECURE CLOUD BACKUP    | -$49.99    | $56,436.92
         | (encrypted storage)      |            |
Sep 15   | GAS STATION              | -$52.30    | $56,384.62
Sep 17   | PENDING-COFFEE SHOP      | -$6.50     | $56,378.12

SAVINGS ACCOUNT: ****4783
Balance: $128,450.00

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

NOTES:
• Adrian was receiving $8,500 bi-weekly from his consulting firm
• Sep 5: $12,000 payment FROM Hargrove & Associates (consulting fee)
  — Ironic: H&A was paying Adrian to audit their own books
• Sep 12: Secure cloud backup subscription — likely for the 
  whistleblower evidence
• Combined checking + savings: ~$185,000
• Plus home equity, investments, life insurance`,
    locked: false,
    keyClues: [
      'Adrian was well-off — $185K in accounts plus assets',
      'Hargrove paid Adrian $12K on Sep 5 — hired him to audit (ironic)',
      'Cloud backup purchased Sep 12 — for whistleblower evidence',
      'Consistent income — no financial desperation'
    ],
    date: 'August-September 2024',
    tags: ['bank', 'financial', 'adrian', 'income'],
  },
  {
    id: 'FIN-002',
    title: 'Bank Statements — Elena Whitmore (Secret Account)',
    category: 'financial',
    format: 'financial',
    summary: 'Elena Whitmore\'s separate personal bank account that Adrian didn\'t know about.',
    content: `METROPOLITAN SAVINGS BANK
ACCOUNT STATEMENT — CONFIDENTIAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Account Holder: Elena M. Whitmore
Account: ****9156 (Savings)
★ Individual account — NOT a joint account

Period: June 1 — September 17, 2024

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Opening Balance (Jun 1): $12,400.00

TRANSACTIONS:

DATE     | DESCRIPTION              | AMOUNT     | BALANCE
---------|--------------------------|------------|----------
Jun 15   | TRANSFER FROM JOINT ACCT | +$2,000.00 | $14,400.00
Jul 1    | TRANSFER FROM JOINT ACCT | +$2,000.00 | $16,400.00
Jul 15   | TRANSFER FROM JOINT ACCT | +$2,000.00 | $18,400.00
Aug 1    | TRANSFER FROM JOINT ACCT | +$2,000.00 | $20,400.00
Aug 15   | TRANSFER FROM JOINT ACCT | +$2,000.00 | $22,400.00
Sep 1    | TRANSFER FROM JOINT ACCT | +$2,000.00 | $24,400.00
Sep 4    | CROSS LAW OFFICES        | -$5,000.00 | $19,400.00
         | (retainer — divorce atty)|            |
Sep 15   | TRANSFER FROM JOINT ACCT | +$2,000.00 | $21,400.00

Closing Balance: $21,400.00

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

NOTES:

★ Elena has been siphoning $2,000 per paycheck from the 
  joint account into this personal savings account since 
  at least June.

★ $5,000 retainer to Nathan Cross's law firm on September 4 — 
  divorce attorney retained before the murder.

★ Adrian Whitmore does not appear as a co-owner or authorized 
  user on this account.

★ This account was discovered through subpoena of Elena's 
  financial records — she did not voluntarily disclose it.`,
    locked: false,
    keyClues: [
      'Elena had a SECRET savings account Adrian didn\'t know about',
      'Siphoning $2K/month from joint account — building divorce fund',
      'Paid $5K retainer to divorce attorney on Sep 4',
      'Consistent with divorce planning — not murder planning',
      'Didn\'t disclose this account voluntarily'
    ],
    date: 'June-September 2024',
    tags: ['bank', 'elena', 'secret-account', 'divorce', 'financial'],
  },
  {
    id: 'FIN-003',
    title: 'Hargrove & Associates — Financial Audit Summary',
    category: 'financial',
    format: 'document',
    summary: 'Summary of Adrian Whitmore\'s forensic audit findings at Hargrove & Associates.',
    content: `WHITMORE & PHAM FORENSIC CONSULTING
CONFIDENTIAL AUDIT SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CLIENT: Hargrove & Associates, LLP
ENGAGEMENT: Annual financial review + forensic audit
LEAD AUDITOR: Adrian J. Whitmore, CPA, CFE
DATE: September 14, 2024 (DRAFT — NOT YET FILED)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

FINDINGS SUMMARY:

1. CLIENT TRUST ACCOUNT IRREGULARITIES

Over the period of January 2021 through August 2024, a total 
of $3,247,812.00 has been diverted from client trust accounts 
through unauthorized transfers to three shell companies:

• Meridian Holdings LLC (Delaware) — $1,420,000
• Apex Consulting Group Inc (Nevada) — $980,000  
• Lakeview Properties Ltd (Wyoming) — $847,812

All three entities:
— Registered within 6 months of each other (late 2020)
— Share the same registered agent: Pacific Corp Services
— Have no verifiable business operations
— Have no employees
— Bank accounts receive only transfers from H&A trust accounts

2. AUTHORIZATION ANALYSIS

Transfer authorizations bear the electronic signature of 
SOPHIE HARGROVE, Junior Partner.

However:
— Sophie Hargrove's signature authority was granted in Jan 2021
  (coinciding exactly with the start of diversions)
— The transfers were buried within routine operating expenses
— Many were labeled as "client expense reimbursements"
— Sophie Hargrove signed batches of 20-30 documents at a time
— It is my professional opinion that Ms. Hargrove was UNAWARE 
  of the nature of these specific transactions

3. TRAIL TO MARCUS HARGROVE

— Pacific Corp Services (registered agent for all 3 shells) 
  was used by Marcus Hargrove for 2 personal LLCs in 2018
— Marcus Hargrove's personal assistant set up the transfers
— Email correspondence shows Marcus directing the creation 
  of "special expense categories" in the accounting system

4. SCOPE OF HARM

— At least 14 client trust accounts were affected
— Individual diversions ranged from $15,000 to $280,000
— No clients have been notified
— Trust account balances were manipulated to conceal shortfalls

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

RECOMMENDATION:

Immediate referral to:
1. SEC (Securities and Exchange Commission)
2. State Bar Association
3. FBI (wire fraud)

★ This report was found on the USB drive in Adrian's desk.
★ A copy was also in the home safe (confirmed by Lisa Pham).
★ Adrian planned to submit to the SEC on Monday, September 18.
★ He was murdered Sunday evening, September 17.`,
    locked: false,
    keyClues: [
      '$3.2 million embezzlement at Hargrove & Associates confirmed',
      'Three shell companies used to funnel money',
      'Sophie Hargrove used as unknowing signatory',
      'Trail leads directly to Marcus Hargrove',
      'Adrian was going to SEC on Monday — killed Sunday night',
      'This is the MOTIVE for murder'
    ],
    date: 'September 14, 2024',
    tags: ['audit', 'hargrove', 'embezzlement', 'motive', 'financial', 'critical'],
  },
  {
    id: 'FIN-004',
    title: 'Cash Withdrawal — Marcus Hargrove',
    category: 'financial',
    format: 'financial',
    summary: 'Large cash withdrawal from Marcus Hargrove\'s personal account.',
    content: `PREMIER BANK & TRUST
TRANSACTION DETAIL — SUBPOENA RESPONSE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Account Holder: Marcus R. Hargrove
Account: ****8834 (Personal Checking)

FLAGGED TRANSACTION:

Date: September 2, 2024
Type: CASH WITHDRAWAL (in-person, teller)
Amount: $50,000.00
Branch: Premier Bank, 200 Financial Plaza
Teller: #4417

Currency Transaction Report (CTR) filed with FinCEN 
per federal requirements for cash transactions over $10,000.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CONTEXT:

• $50,000 cash withdrawal is highly unusual for this account
• Account typically shows standard personal expenses 
  ($3,000-8,000/month)
• No documented business purpose for this withdrawal
• Marcus Hargrove declined to explain the purpose when 
  asked by investigators, citing attorney-client privilege
  (NOTE: attorney-client privilege does not apply to 
  personal financial transactions)

★ September 2, 2024 is the SAME DAY that Daniel Voss 
  purchased a burner phone (see DIG-004 notes)

★ $50,000 cash is consistent with a payment for 
  contracted services that the payer wishes to be 
  untraceable

ADDITIONAL CONTEXT:
• Hargrove's account shows no similar large cash 
  withdrawals in the previous 24 months
• The withdrawal was made 15 days before the murder`,
    locked: false,
    keyClues: [
      '$50K cash withdrawal — same day Voss bought burner phone',
      'Highly unusual for Hargrove\'s account',
      'Cash is untraceable — consistent with hiring someone',
      'Hargrove refused to explain the withdrawal',
      'Links Hargrove to Voss financially — payment for the hit'
    ],
    date: 'September 2, 2024',
    tags: ['cash', 'hargrove', 'payment', 'voss', 'financial', 'critical'],
  },
  {
    id: 'FIN-005',
    title: 'Bank Records — Daniel Voss',
    category: 'financial',
    format: 'financial',
    summary: 'Daniel Voss\'s bank records showing suspicious cash deposits.',
    content: `NATIONAL COMMUNITY BANK
ACCOUNT STATEMENT — LAW ENFORCEMENT SUBPOENA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Account Holder: Daniel R. Voss
Account: ****3301 (Checking)

Period: August-October 2024

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SELECTED TRANSACTIONS:

DATE     | DESCRIPTION              | AMOUNT     | BALANCE
---------|--------------------------|------------|----------
Aug 1    | VOSS INVESTIGATIONS LLC  | +$3,200.00 | $8,744.00
Aug 15   | RENT                     | -$1,800.00 | $6,944.00
Aug 20   | UTILITIES/MISC           | -$450.00   | $6,494.00
Sep 1    | VOSS INVESTIGATIONS LLC  | +$3,200.00 | $9,694.00
Sep 3    | ★ CASH DEPOSIT           | +$9,500.00 | $19,194.00
Sep 5    | ★ CASH DEPOSIT           | +$9,500.00 | $28,694.00
Sep 8    | ★ CASH DEPOSIT           | +$9,500.00 | $38,194.00
Sep 10   | ★ CASH DEPOSIT           | +$9,500.00 | $47,694.00
Sep 12   | ★ CASH DEPOSIT           | +$9,500.00 | $57,194.00
Sep 15   | RENT                     | -$1,800.00 | $55,394.00
Sep 17   | COMFORT INN              | -$149.00   | $55,245.00
Sep 19   | HERTZ CAR RENTAL         | -$387.00   | $54,858.00

★★★ FIVE CASH DEPOSITS OF $9,500 EACH = $47,500 ★★★

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ANALYSIS:

• Voss's normal income: ~$3,200/month from his PI business
• Between September 3-12, he deposited $47,500 in CASH
• Each deposit was $9,500 — just below the $10,000 CTR 
  reporting threshold
• This is classic "structuring" — a federal crime 
  (31 USC §5324)
• The deposits began the day AFTER Hargrove withdrew $50,000 
  in cash (September 2 — see FIN-004)

★ $50,000 withdrawn by Hargrove
★ $47,500 deposited by Voss ($2,500 difference = expenses?)
★ Timing perfectly aligns
★ Structuring to avoid reporting thresholds

This establishes the financial connection between Hargrove 
and Voss — Hargrove PAID Voss approximately $50,000, and 
Voss deposited it in structured amounts to avoid detection.

ADDITIONAL:
• Comfort Inn charge on Sep 17 — hotel near Elderwood Drive
• Hertz car rental on Sep 19 — returned rental car after murder`,
    locked: true,
    unlockRequirements: ['DIG-004'],
    unlockHint: 'First uncover the burner phone records linking Voss to Hargrove.',
    keyClues: [
      'Voss deposited $47,500 in structured cash deposits',
      'Each deposit $9,500 — just under $10K reporting threshold',
      'Deposits started day after Hargrove withdrew $50K',
      '$50K out from Hargrove → $47.5K in to Voss = payment for hit',
      'Structuring is itself a federal crime',
      'Comfort Inn charge confirms hotel near crime scene'
    ],
    date: 'August-October 2024',
    tags: ['bank', 'voss', 'cash', 'structuring', 'hargrove', 'payment', 'critical'],
  },
  {
    id: 'FIN-006',
    title: 'Life Insurance Policy — Adrian Whitmore',
    category: 'financial',
    format: 'document',
    summary: 'Life insurance policy details for the victim.',
    content: `METROPOLITAN LIFE INSURANCE COMPANY
POLICY SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Policy Number: ML-2019-442871
Type: Term Life Insurance
Issue Date: June 15, 2019

INSURED: Adrian James Whitmore
DOB: April 3, 1972

BENEFICIARY: Elena Marie Whitmore (spouse) — 100%
CONTINGENT BENEFICIARY: James Arthur Whitmore (brother)

FACE AMOUNT: $2,000,000.00

PREMIUM: $385.00/month (auto-pay from checking)

STATUS: Active, premiums current

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

EXCLUSIONS:
• Suicide within first 2 years — N/A (policy >2 years old)
• Fraud or material misrepresentation
• Active military combat

PAYOUT CONDITIONS:
• Death of insured → beneficiary receives face amount
• Homicide: Payable UNLESS beneficiary is found criminally 
  responsible for insured's death
• Investigation hold: Insurer may delay payment pending 
  criminal investigation outcome

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

NOTE: Elena Whitmore stands to receive $2,000,000 from 
this policy. This represents a potential financial motive.

However, Elena was confirmed to be at Ristorante Bella 
during the actual time of death (9:00-9:30 PM). Her 
phone and cell tower data confirm this alibi.

The policy would NOT pay out if Elena is convicted of 
involvement in Adrian's death.

★ This policy is a RED HERRING as a murder motive for Elena. 
  She benefits financially, but did not commit the murder. 
  Her actual crime was removing the will and tampering with 
  evidence AFTER finding the body.`,
    locked: false,
    keyClues: [
      '$2M life insurance with Elena as beneficiary — motive red herring',
      'Elena benefits from death BUT has alibi for actual murder time',
      'Policy won\'t pay if beneficiary is responsible for death',
      'Elena researched "life insurance payout" on day of murder',
      'Designed to misdirect investigators toward Elena'
    ],
    date: 'June 2019',
    tags: ['insurance', 'elena', 'motive', 'red-herring', 'financial'],
  },
  {
    id: 'FIN-007',
    title: 'Hotel Booking — Daniel Voss',
    category: 'financial',
    format: 'financial',
    summary: 'Hotel reservation records for Daniel Voss near the crime scene.',
    content: `COMFORT INN — 445 COMMERCE BOULEVARD
GUEST REGISTRATION RECORD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SUBPOENA RESPONSE — Case 2024-0917

Guest: Daniel Voss
Address: 1847 Westpark Drive, Apt 3B
Phone: (555) 660-8800
ID: State driver's license (verified)

Check-in: September 15, 2024 (3:00 PM)
Check-out: September 19, 2024 (11:00 AM)
Room: 214
Rate: $149.00/night

Payment: Visa ending 3301

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

HOTEL IS LOCATED:
• 2.8 miles from 742 Elderwood Drive (crime scene)
• ~8 minute drive
• Accessible via Commerce Blvd → Oak Street → Elderwood Drive
• OR via Commerce Blvd → Main Street → Maple Street 
  (back approach near alley)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

KEY CARD ACCESS LOG:

Sep 15: Room entered 3:15 PM, 6:30 PM, 11:00 PM
Sep 16: Room entered 8:00 AM, 1:00 PM, 7:00 PM, 11:30 PM
Sep 17: Room entered 8:00 AM, 3:15 PM, 6:20 PM, 10:00 PM ★
Sep 18: Room entered 9:00 AM, checked out 11:00 AM

★ September 17 — NO room access between 6:20 PM and 10:00 PM
  — This 3 hour 40 minute gap aligns with Voss's GPS data 
    showing him traveling to and from the Elderwood area

★ Voss checked in 2 days before the murder and checked out 
  2 days after — he was in the area specifically for this job.

FRONT DESK NOTES:
"Guest was quiet. No visitors. Paid with credit card. 
No complaints."`,
    locked: false,
    keyClues: [
      'Voss stayed at hotel 2.8 miles from crime scene',
      'Checked in 2 days before, out 2 days after murder',
      'No room access 6:20 PM - 10:00 PM on murder night — was at scene',
      'Hotel gap perfectly matches GPS data',
      'Voss was in area specifically for this job'
    ],
    date: 'September 15-19, 2024',
    tags: ['hotel', 'voss', 'location', 'timeline', 'financial'],
  },
  {
    id: 'FIN-008',
    title: 'Taxi Receipt — Daniel Voss (Reconnaissance)',
    category: 'financial',
    format: 'financial',
    summary: 'Taxi receipt showing Voss traveled near the Whitmore residence days before the murder.',
    content: `CITY CAB COMPANY
RECEIPT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Date: September 15, 2024
Trip ID: CC-2024-09150847

Pickup: Comfort Inn, 445 Commerce Blvd
Time: 2:15 PM

Dropoff: Corner of Maple Street & Oak Avenue
Time: 2:35 PM

Fare: $18.50
Tip: $3.00
Total: $21.50
Payment: Cash

Driver: Mohammad Hassan (Badge #4471)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

INVESTIGATOR NOTES:

• Maple Street & Oak Avenue is 2 blocks from 742 Elderwood Drive
• This was September 15 — 2 days before the murder
• Voss took a taxi to the area BEFORE renting a car
• This appears to be reconnaissance — scouting the area on foot
• He likely walked from the drop-off point to observe the 
  Whitmore residence, back alley, and surrounding streets
• The return trip was not via City Cab — possibly walked 
  or used a rideshare

★ Driver Mohammad Hassan confirmed: "He seemed like a 
  normal passenger. Asked to be dropped at the corner, 
  not at a specific address. I thought that was a little 
  odd. He was dressed business-casual, carrying nothing. 
  Paid cash."`,
    locked: false,
    keyClues: [
      'Voss scouted the area 2 days before the murder',
      'Took taxi to within 2 blocks of Whitmore house',
      'Asked for corner drop-off, not specific address — discrete',
      'Reconnaissance trip — planning the murder',
      'Paid cash — avoiding paper trail'
    ],
    date: 'September 15, 2024',
    tags: ['taxi', 'voss', 'reconnaissance', 'planning', 'financial'],
  },
];
