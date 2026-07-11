import { EvidenceItem } from '@/types';
import { EASTER_EGGS } from '@/data/config';

/**
 * Phone & Digital Evidence (DIG-001 through DIG-012)
 */
export const digitalEvidence: EvidenceItem[] = [
  {
    id: 'DIG-001',
    title: 'Phone Log — Adrian Whitmore (Victim)',
    category: 'phone-digital',
    format: 'digital',
    summary: 'Complete phone call log from the victim\'s iPhone for September 17, 2024.',
    content: `METROPOLITAN POLICE DEPARTMENT
DIGITAL FORENSICS UNIT — PHONE RECORDS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PHONE CALL LOG EXTRACTION

Device: iPhone 15 Pro (recovered from crime scene desk)
Owner: Adrian J. Whitmore
Carrier: Verizon
Number: (555) 342-7819
Date: September 17, 2024

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

INCOMING / OUTGOING CALLS — SEPTEMBER 17, 2024:

TIME     | DIR | NUMBER          | CONTACT      | DURATION
---------|-----|-----------------|--------------|--------
07:12 AM | IN  | (555) 891-2340  | Lisa Pham    | 4 min
08:45 AM | OUT | (555) 623-1100  | H&A Office   | 2 min
09:30 AM | IN  | (555) 445-6677  | Unknown      | 0 min (missed)
10:15 AM | OUT | (555) 891-2340  | Lisa Pham    | 12 min
12:30 PM | OUT | (555) 344-8900  | Elena Mobile | 1 min
01:15 PM | IN  | (555) 623-1100  | H&A Office   | 8 min
03:00 PM | OUT | (555) 200-3311  | James Mobile | 3 min
05:45 PM | IN  | (555) 200-3311  | James Mobile | 6 min
06:30 PM | IN  | (555) 200-3311  | James Mobile | 4 min
08:50 PM | OUT | (555) 891-2340  | Lisa Pham    | 7 min ★

★ LAST OUTGOING CALL — 8:50 PM to Lisa Pham

NOTES:
• Call to Lisa Pham at 8:50 PM is the LAST known communication
  from the victim. Lisa confirmed he discussed "the files" and
  said he would "send everything to the SEC on Monday"
• Multiple calls with James Whitmore in the afternoon/evening
  — James confirmed they discussed "Dad's estate and the house"
• Call to H&A Office at 8:45 AM — Hargrove & Associates main line
• Missed call at 9:30 AM from unknown number — could not be traced
  (possible burner phone)
• No calls after 8:50 PM — consistent with death shortly after

NO INCOMING CALLS FROM ELENA after 12:30 PM.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

TEXT MESSAGES: See DIG-007
WHATSAPP: See DIG-005
DELETED DATA: See DIG-008 (locked)`,
    locked: false,
    keyClues: [
      'Last call at 8:50 PM to Lisa Pham — victim alive then',
      'Victim planned to contact SEC on Monday about Hargrove',
      'Multiple calls with James about estate — confirms dispute',
      'Missed call from unknown number at 9:30 AM — possible burner',
      'No calls from Elena after 12:30 PM',
      'No calls after 8:50 PM — death shortly after'
    ],
    date: 'September 17, 2024',
    tags: ['phone', 'calls', 'victim', 'timeline', 'lisa-pham', 'critical'],
  },
  {
    id: 'DIG-002',
    title: 'Phone Log — Elena Whitmore',
    category: 'phone-digital',
    format: 'digital',
    summary: 'Phone call log from Elena Whitmore\'s mobile for September 17, 2024.',
    content: `METROPOLITAN POLICE DEPARTMENT
DIGITAL FORENSICS UNIT — PHONE RECORDS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PHONE CALL LOG — SUBPOENA EXTRACT

Owner: Elena M. Whitmore
Carrier: AT&T
Number: (555) 344-8900
Date: September 17, 2024

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

INCOMING / OUTGOING CALLS — SEPTEMBER 17, 2024:

TIME      | DIR | NUMBER          | CONTACT         | DURATION
----------|-----|-----------------|-----------------|--------
09:15 AM  | OUT | (555) 729-4100  | Hair Salon      | 3 min
10:00 AM  | IN  | (555) 344-2200  | Nathan Cross    | 18 min
11:30 AM  | OUT | (555) 344-2200  | Nathan Cross    | 22 min
12:30 PM  | IN  | (555) 342-7819  | Adrian Mobile   | 1 min
01:45 PM  | OUT | (555) 887-3300  | Bella Restaurant| 2 min
03:30 PM  | OUT | (555) 729-4100  | Hair Salon      | 1 min
05:00 PM  | IN  | (555) 344-2200  | Nathan Cross    | 11 min
06:45 PM  | OUT | (555) 887-3300  | Bella Restaurant| 1 min

★★★ GAP: NO CALLS FROM 6:45 PM TO 11:40 PM ★★★

11:40 PM  | OUT | (555) 344-2200  | Nathan Cross    | 4 min
11:47 PM  | OUT | 911             | Emergency       | 8 min

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

★ CRITICAL OBSERVATION:

There is a nearly FIVE-HOUR gap in Elena's phone activity 
(6:45 PM to 11:40 PM). During this time:

— She claims she was at dinner at Ristorante Bella (7:00-9:30 PM)
— She says she drove home and arrived ~9:45 PM
— She says she went upstairs, changed clothes, watched TV
— She says she came downstairs at ~11:40 PM and found the body
— She called Nathan Cross (her divorce attorney) BEFORE calling 911

★ Why did she call her DIVORCE ATTORNEY before calling 
  emergency services?

Elena's explanation: "I panicked. Nathan is a close friend. 
I called him first without thinking."

Nathan Cross confirms receiving the 11:40 PM call: "She was 
hysterical. She said Adrian was dead. I told her to call 911 
immediately."

TIME BETWEEN ARRIVING HOME (~9:45 PM) AND CALLING 911 (11:47 PM):
★ APPROXIMATELY 2 HOURS UNACCOUNTED FOR ★`,
    locked: false,
    keyClues: [
      'Five-hour gap in phone activity (6:45 PM - 11:40 PM)',
      'Called divorce attorney Nathan Cross BEFORE calling 911',
      '~2 hours between arriving home and calling 911',
      'Multiple calls to Nathan Cross throughout the day — divorce planning',
      'Elena was at dinner — confirmed alibi for the actual murder time',
      'But what did she do for 2 hours after finding the body?'
    ],
    date: 'September 17, 2024',
    tags: ['phone', 'elena', 'gap', 'timeline', 'suspicious', 'critical'],
  },
  {
    id: 'DIG-003',
    title: 'Phone Log — James Whitmore',
    category: 'phone-digital',
    format: 'digital',
    summary: 'Phone call log from James Whitmore\'s mobile for September 17, 2024.',
    content: `METROPOLITAN POLICE DEPARTMENT
DIGITAL FORENSICS UNIT — PHONE RECORDS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PHONE CALL LOG — SUBPOENA EXTRACT

Owner: James A. Whitmore
Carrier: T-Mobile
Number: (555) 200-3311
Date: September 17, 2024

GPS: Location services ON

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CALLS — SEPTEMBER 17, 2024:

TIME      | DIR | NUMBER          | CONTACT      | DURATION
----------|-----|-----------------|--------------|--------
08:00 AM  | OUT | (555) 600-4400  | Jim's Auto   | 5 min
11:00 AM  | IN  | (555) 442-8800  | Landlord     | 3 min
03:00 PM  | IN  | (555) 342-7819  | Adrian       | 3 min
05:45 PM  | OUT | (555) 342-7819  | Adrian       | 6 min
06:30 PM  | OUT | (555) 342-7819  | Adrian       | 4 min
09:15 PM  | OUT | (555) 720-1100  | Pete's Bar   | 1 min

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

GPS LOCATION DATA (from phone carrier):

TIME      | LOCATION
----------|------------------------------------------
All day   | James's apartment (14 Oak Street)
05:30 PM  | Departed apartment
05:55 PM  | Arrived: Elderwood Drive area ★
06:30 PM  | Still at Elderwood Drive area ★
07:45 PM  | Moving — Elderwood Drive
08:12 PM  | Departed Elderwood Drive area ★
08:25 PM  | Arrived: Pete's Bar (221 Main Street)
09:15 PM  | Still at Pete's Bar
11:30 PM  | Pete's Bar (confirmed by bar staff)

★ James was at/near Adrian's house from ~5:55 PM to 8:12 PM

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

NOTES:

• James confirms visiting Adrian that evening to discuss 
  their father's estate
• He says he arrived around 6 PM, they argued about the 
  inheritance, and he left "around 8"
• GPS confirms departure at 8:12 PM
• He went directly to Pete's Bar — staff and patrons 
  confirm he arrived ~8:25 PM and stayed until close
• His phone shows a call to Pete's Bar at 9:15 PM 
  (probably ordering food — bar confirmed)

★ James LEFT the area ~40 minutes BEFORE the estimated 
  actual time of death (9:00-9:30 PM)

★ James has a verified alibi from 8:25 PM onward 
  (Pete's Bar — multiple witnesses)`,
    locked: false,
    keyClues: [
      'James was at Adrian\'s house from ~6 PM to 8:12 PM',
      'Left 40 minutes BEFORE estimated death (9:00-9:30 PM)',
      'Solid alibi from 8:25 PM onward at Pete\'s Bar',
      'Was there to argue about inheritance — his fingerprints on gun explained',
      'GPS confirms he left well before the murder'
    ],
    date: 'September 17, 2024',
    tags: ['phone', 'james', 'gps', 'alibi', 'timeline'],
  },
  {
    id: 'DIG-004',
    title: 'Burner Phone Records — Daniel Voss',
    category: 'phone-digital',
    format: 'digital',
    summary: 'Call and text records from a prepaid burner phone linked to Daniel Voss.',
    content: `METROPOLITAN POLICE DEPARTMENT
DIGITAL FORENSICS UNIT — PHONE RECORDS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

BURNER PHONE RECORDS — SUBPOENA EXTRACT

Phone: Samsung Galaxy A14 (prepaid)
Carrier: TracFone
Number: (555) 993-0047
Purchased: September 2, 2024 (Walmart, cash purchase)
★ Phone registered to: "John Smith" (fake identity)
★ Linked to Daniel Voss via cell tower correlation with 
  his primary phone

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ALL CALL/TEXT ACTIVITY:

DATE       | TIME     | DIR | NUMBER         | DURATION/TYPE
-----------|----------|-----|----------------|-------------
Sep 3      | 10:00 AM | IN  | (555) 623-1109 | 4 min call
Sep 5      | 02:15 PM | IN  | (555) 623-1109 | 8 min call
Sep 8      | 11:30 AM | OUT | (555) 623-1109 | 3 min call
Sep 10     | 09:00 AM | IN  | (555) 623-1109 | 12 min call
Sep 12     | 04:45 PM | IN  | (555) 623-1109 | 6 min call
Sep 14     | 10:00 AM | IN  | (555) 623-1109 | 15 min call
Sep 15     | 03:30 PM | OUT | (555) 623-1109 | 2 min call
Sep 17     | 08:00 AM | IN  | (555) 623-1109 | 5 min call ★
Sep 17     | 06:30 PM | IN  | (555) 623-1109 | 3 min call ★
Sep 17     | 09:35 PM | OUT | (555) 623-1109 | 1 min call ★

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

★★★ ALL CALLS ARE TO/FROM A SINGLE NUMBER: (555) 623-1109 ★★★

Number identified as: MARCUS HARGROVE — PERSONAL MOBILE

This burner phone was used EXCLUSIVELY for communication 
between Daniel Voss and Marcus Hargrove over a 15-day 
period leading up to the murder.

KEY CALLS ON MURDER DAY (September 17):

8:00 AM — Hargrove called Voss (5 min)
  → Morning of the murder

6:30 PM — Hargrove called Voss (3 min)
  → Early evening, shortly before Voss moved to area

★ 9:35 PM — Voss called Hargrove (1 min)
  → Just MINUTES after the estimated time of death
  → A brief call — possibly confirming "it's done"

The phone was never used again after September 17.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CELL TOWER DATA FOR BURNER (September 17):

TIME     | TOWER             | AREA
---------|-------------------|---------------------------
8:00 AM  | Tower 14-B        | Downtown (Voss's hotel area)
6:30 PM  | Tower 14-B        | Downtown
8:35 PM  | Tower 22-A        | Elderwood/Maple area ★
9:35 PM  | Tower 22-A        | Elderwood/Maple area ★
10:00 PM | Tower 14-B        | Downtown (returned to hotel)

★ Burner phone was in the Elderwood Drive area (near crime 
  scene) from at least 8:35 PM through 9:35 PM.`,
    locked: true,
    unlockRequirements: ['FIN-004', 'MISC-005'],
    unlockHint: 'Follow the money trail from Hargrove and cross-reference his phone records.',
    keyClues: [
      'Burner phone used ONLY to communicate with Marcus Hargrove',
      '15 days of calls leading up to murder — planning',
      '9:35 PM call — minutes after death — "it\'s done" call',
      'Phone in Elderwood area from 8:35-9:35 PM — at crime scene',
      'Directly links Hargrove to Voss as co-conspirators',
      'Phone never used again after murder night'
    ],
    date: 'October 2, 2024',
    tags: ['burner-phone', 'voss', 'hargrove', 'conspiracy', 'critical', 'key-evidence'],
  },
  {
    id: 'DIG-005',
    title: 'WhatsApp Chat — Adrian Whitmore & Lisa Pham',
    category: 'phone-digital',
    format: 'digital',
    summary: 'WhatsApp conversation between the victim and his business partner about Hargrove & Associates.',
    content: `METROPOLITAN POLICE DEPARTMENT
DIGITAL FORENSICS UNIT — MESSAGING EXTRACTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

WHATSAPP CONVERSATION EXTRACT

Participants:
• Adrian Whitmore (AW)
• Dr. Lisa Pham (LP)

Date Range: September 10-17, 2024

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

[September 10, 2024]

AW (2:15 PM): Lisa, I've found something at H&A that 
doesn't add up. Can we talk?

LP (2:22 PM): Sure, what kind of something?

AW (2:25 PM): Financial irregularities. Big ones. I need 
to finish auditing before I say more. Can you pull the 
2021-2023 client trust account records for me?

LP (2:30 PM): Consider it done. How big are we talking?

AW (2:31 PM): Seven figures. Maybe eight.

LP (2:32 PM): Jesus. Are you sure?

AW (2:35 PM): Almost. Give me the records and I'll know 
for certain by end of week.

[September 12, 2024]

AW (11:00 AM): Got the records. It's worse than I thought.

LP (11:15 AM): How worse?

AW (11:18 AM): $3.2 million diverted from client trust 
accounts over 3 years. Routed through shell companies.

LP (11:20 AM): Who's behind it?

AW (11:22 AM): Still working on that. But the signatory 
on the transfer authorizations is Sophie Hargrove.

LP (11:25 AM): Marcus's daughter?? She just made junior 
partner. She's like 28.

AW (11:28 AM): I don't think she knows what she signed. 
The documents were buried in routine paperwork. Someone 
used her signature authority.

LP (11:30 AM): Someone meaning Marcus?

AW (11:32 AM): I'm not saying that yet. But who else 
had access to set up the shell companies?

LP (11:35 AM): Adrian, be careful. If this is Marcus 
Hargrove, he has a lot of power. A LOT of connections.

AW (11:38 AM): I know. But we have a legal obligation 
to report this. I'm going to the SEC.

LP (11:40 AM): When?

AW (11:42 AM): Next week. I want everything documented 
first. Bulletproof.

[September 15, 2024]

AW (3:00 PM): Documentation is almost complete. I've 
got everything on a secure drive.

LP (3:10 PM): Where are you keeping it?

AW (3:12 PM): Home safe. And a backup in cloud storage 
under a different account. Password protected.

LP (3:15 PM): Smart. Have you told Elena?

AW (3:18 PM): No. We're... not in a great place right now.

LP (3:20 PM): I'm sorry to hear that. 

AW (3:22 PM): It is what it is. Right now I need to 
focus on this. Monday I contact the SEC.

LP (3:25 PM): Monday. I'll be ready to support you. 
Be careful this weekend.

AW (3:27 PM): Always am. Thanks, Lisa.

[September 17, 2024 — DAY OF MURDER]

AW (7:15 AM): Morning. Quick question — did you ever 
meet a PI named Daniel Voss? He's been asking around 
the office about our audit work.

LP (7:20 AM): Never heard of him. A PI? Who hired him?

AW (7:22 AM): Don't know. But it makes me nervous. 
Someone knows we're looking.

LP (7:25 AM): Adrian, maybe you should go to the SEC 
TODAY. Don't wait until Monday.

AW (7:28 AM): I need the weekend to finish the last 
reconciliation. Monday. I promise.

LP (8:55 PM): Hey, you called but I was in the shower. 
Everything ok?

AW (8:57 PM): Yeah. Just wanted to confirm — Monday 
morning, 9 AM, I'm sending everything to the SEC. 
Can you be available if they call?

LP (8:59 PM): Absolutely. Monday at 9.

AW (9:01 PM): Thanks Lisa. Talk tomorrow.

★ THIS WAS ADRIAN WHITMORE'S LAST MESSAGE. ★

[September 18, 2024]

LP (8:30 AM): Adrian? Tried calling. No answer. 
Everything ok?

LP (10:15 AM): Adrian please respond. I'm worried.

LP (12:00 PM): I just saw the news. Oh my god.`,
    locked: false,
    keyClues: [
      '$3.2 million embezzlement at Hargrove & Associates',
      'Sophie Hargrove\'s signature used without her knowledge',
      'Adrian planned to go to SEC on Monday — murdered Sunday night',
      'Adrian noticed Daniel Voss asking around the office — knew he was being watched',
      'Adrian and Elena "not in a great place" — marriage issues',
      'Last message at 9:01 PM — killed within 15-30 minutes'
    ],
    date: 'September 10-17, 2024',
    tags: ['whatsapp', 'lisa-pham', 'hargrove', 'embezzlement', 'sec', 'critical'],
  },
  {
    id: 'DIG-006',
    title: 'WhatsApp Chat — Elena Whitmore & Nathan Cross',
    category: 'phone-digital',
    format: 'digital',
    summary: 'WhatsApp conversation between Elena and her divorce attorney.',
    content: `METROPOLITAN POLICE DEPARTMENT
DIGITAL FORENSICS UNIT — MESSAGING EXTRACTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

WHATSAPP CONVERSATION EXTRACT

Participants:
• Elena Whitmore (EW)
• Nathan Cross, Attorney (NC)

Date Range: September 1-17, 2024 (selected messages)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

[September 1, 2024]

EW (10:00 AM): Nathan, I've made my decision. I want 
to proceed with the divorce.

NC (10:15 AM): Understood. Let's schedule a meeting 
to discuss your options and asset protection.

EW (10:18 AM): Monday works. 2 PM?

NC (10:20 AM): Perfect. In the meantime, can you get 
me a list of joint assets? Properties, accounts, 
investments?

EW (10:22 AM): I'll try. Adrian handles all the finances. 
I don't have access to everything.

[September 5, 2024]

EW (3:00 PM): Nathan, I have a question. Adrian has 
a will. If something were to happen... who gets what?

NC (3:15 PM): I'd need to see the will. Do you know 
where it's kept?

EW (3:18 PM): Home safe. I know the combination.

NC (3:22 PM): Generally, a will supersedes state intestacy 
laws. If the will leaves everything to someone else, 
a divorce filing would protect your claim to marital 
assets. Without a divorce filing, the will controls.

EW (3:25 PM): And if there's no will? Or if the will 
disappeared?

NC (3:30 PM): ★ Elena, I need to be very clear. I cannot 
advise you to destroy or conceal legal documents. That 
would be a criminal act. Are we clear?

EW (3:32 PM): Of course. I was just asking hypothetically.

NC (3:35 PM): Hypothetically, without a valid will, 
state law gives the surviving spouse the majority of 
the estate. But again — I cannot advise document 
destruction.

[September 12, 2024]

EW (11:00 AM): I found out Adrian's will leaves almost 
everything to his brother James. The house. The 
investments. I get practically nothing.

NC (11:10 AM): That's why we need to file for divorce 
ASAP. Once filed, you're entitled to equitable 
distribution of marital assets regardless of the will.

EW (11:15 AM): How long does filing take?

NC (11:18 AM): I can have papers ready within 2 weeks. 
We can file by end of September.

EW (11:20 AM): Ok. Let's do it.

[September 17, 2024 — DAY OF MURDER]

EW (10:05 AM): Nathan, can we move the filing up? 
Things are getting worse at home.

NC (10:20 AM): I'm working on it. Should have papers 
ready by next Wednesday.

EW (5:05 PM): Going to dinner tonight. Need to clear 
my head. Talk tomorrow.

NC (5:10 PM): Take care of yourself, Elena.

★ No messages from Elena until 11:38 PM:

EW (11:38 PM): Nathan answer your phone please

EW (11:39 PM): PLEASE CALL ME

NC (11:42 PM): Just spoke with you. Call 911 NOW. 
Do not touch anything.

★ "Do not touch anything" — but Elena had already 
  been in the house for ~2 hours before this call.`,
    locked: false,
    keyClues: [
      'Elena planning divorce — Adrian\'s will leaves everything to James',
      'Elena asked about will "disappearing" — lawyer warned her',
      'Without the will, Elena inherits majority — MOTIVE to remove will',
      'Filed for divorce in secret — Adrian didn\'t know',
      'Nathan\'s "do not touch anything" came too late — she\'d been there 2 hours',
      'Elena knew the safe combination and will location'
    ],
    date: 'September 1-17, 2024',
    tags: ['whatsapp', 'elena', 'divorce', 'will', 'motive', 'critical'],
  },
  {
    id: 'DIG-007',
    title: 'Text Messages — Adrian & James Whitmore',
    category: 'phone-digital',
    format: 'digital',
    summary: 'Text message exchange between the victim and his brother.',
    content: `METROPOLITAN POLICE DEPARTMENT
DIGITAL FORENSICS UNIT — SMS EXTRACTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

TEXT MESSAGE EXTRACT

Between:
• Adrian Whitmore: (555) 342-7819
• James Whitmore: (555) 200-3311

Date Range: September 5-17, 2024

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

[September 5]
JAMES: We need to talk about Dad's estate. You got 
everything and I got scraps. That's not right.

ADRIAN: James, Dad's will was his decision, not mine.

JAMES: Bullshit. You influenced him. Everyone knows 
you were his favorite.

ADRIAN: I don't want to fight about this.

JAMES: Easy for you to say from your big house. I can 
barely make rent.

[September 8]
JAMES: I talked to a lawyer. He says I might have 
grounds to contest the will.

ADRIAN: Do what you need to do, James.

JAMES: I need those documents from Dad's files. The 
ones you took from the house after he died.

ADRIAN: They're in my office. Come get them whenever.

JAMES: This weekend?

ADRIAN: Sure. Sunday works. Come for dinner.

[September 10 — Family Dinner]
JAMES: Thanks for dinner tonight. Sorry things got 
heated.

ADRIAN: It's fine. We're brothers. We'll figure it out.

JAMES: I appreciate you showing me Dad's stuff. I'll 
have my lawyer look at the documents.

ADRIAN: Take your time. And James — I mean it, I'll 
make it right. Let me look into splitting the 
inheritance more fairly.

JAMES: That's all I'm asking.

[September 14]
JAMES: Any update on the inheritance split?

ADRIAN: Been buried in a work thing. Give me until 
next week.

JAMES: You always say that.

[September 17 — Day of Murder]
JAMES (3:05 PM): Adrian, we need to talk TODAY. 
My lawyer says I need those financial records from 
Dad's estate ASAP.

ADRIAN (3:10 PM): I'm busy today James. Serious 
work stuff.

JAMES (5:50 PM): I'm coming over. I need those 
documents.

ADRIAN (5:55 PM): Fine. Come over. Elena's going 
out to dinner.

JAMES (6:35 PM): I'm here. Where are you?

ADRIAN (6:36 PM): Office. Come in through the back, 
door's open.

JAMES (8:00 PM): You're being unreasonable. I'm 
taking the documents I need.

ADRIAN (8:05 PM): Take them. I don't care anymore. 
I have bigger problems right now.

★ Last text exchange. James left at 8:12 PM per GPS.`,
    locked: false,
    keyClues: [
      'James visited on Sep 10 for dinner — explains fingerprints on gun',
      'James came over on Sep 17 for documents — 6 PM to 8:12 PM',
      'Entered through the back door — "door\'s open"',
      'They argued about inheritance but Adrian was conciliatory',
      'Adrian said "I have bigger problems" — referring to Hargrove situation',
      'James took documents and left — confirmed by GPS'
    ],
    date: 'September 5-17, 2024',
    tags: ['texts', 'james', 'inheritance', 'dispute', 'timeline'],
  },
  {
    id: 'DIG-008',
    title: 'Recovered Deleted Data — Adrian\'s Phone',
    category: 'phone-digital',
    format: 'digital',
    summary: 'Deleted messages and draft emails recovered from the victim\'s phone using forensic extraction.',
    content: `METROPOLITAN POLICE DEPARTMENT
DIGITAL FORENSICS UNIT — DELETED DATA RECOVERY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

DELETED DATA RECOVERY REPORT

Device: iPhone 15 Pro (victim's phone)
Tool: Cellebrite UFED Premium
Analyst: Tech. Specialist Ryan Hughes

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

RECOVERED ITEMS:

1. DRAFT EMAIL (never sent)
   Date: September 16, 2024, 11:30 PM
   To: enforcement@sec.gov
   Subject: [DRAFT] Whistleblower Report — Hargrove & Associates

   "Dear SEC Enforcement Division,

   I am writing to report significant financial irregularities 
   at Hargrove & Associates, a law firm where I serve as 
   external forensic accountant.

   Over the past three years, approximately $3.2 million has 
   been diverted from client trust accounts through a series 
   of shell companies. The transfer authorizations bear the 
   signature of Sophie Hargrove, junior partner, but I have 
   strong reason to believe her signature authority was 
   exploited without her knowledge.

   I believe the architect of this scheme is Marcus Hargrove, 
   the firm's senior and founding partner. The shell companies 
   trace back to entities controlled by individuals with known 
   associations to Marcus Hargrove.

   I have compiled complete documentation including:
   — Client trust account statements (2021-2024)
   — Shell company registration records
   — Transfer authorization documents
   — Financial trail analysis

   This documentation is available on a secured external drive 
   and in encrypted cloud backup. I am prepared to provide 
   full cooperation and testimony.

   I am requesting whistleblower protection under [DRAFT]..."

   ★ Email was never sent. Adrian was killed the next day.

2. DELETED BROWSER SEARCH (September 16):
   — "SEC whistleblower protection program"
   — "can employer retaliate against whistleblower"
   — "anonymous SEC tip line"
   — "forensic accountant legal protection"

3. DELETED NOTE (September 15):
   "Project Lighthouse — Summary
   - $3.2M diverted 2021-2024
   - Shell cos: Meridian Holdings, Apex Consulting, Lakeview Ltd
   - Sophie signed everything — doesn't know
   - MH orchestrated — proof in email trail
   - Backup drive in safe
   - Cloud backup: lighthouse.docs@proton.me / PW: [redacted]
   
   ★★★ SEND TO SEC MONDAY MORNING ★★★
   
   Don't trust MH. Don't trust anyone at the firm."`,
    locked: true,
    unlockRequirements: ['DIG-001', 'DIG-005'],
    unlockHint: 'Review the victim\'s phone log and his WhatsApp conversations with Lisa Pham.',
    keyClues: [
      'Adrian had a completed SEC whistleblower report ready to send',
      'Named Marcus Hargrove as the architect of the scheme',
      'Knew Sophie was an unknowing pawn',
      'Had backup evidence in safe AND cloud storage',
      '"Project Lighthouse" was his codename for the investigation',
      'Was killed the day before he planned to send the report'
    ],
    date: 'September 15-16, 2024',
    tags: ['deleted', 'sec', 'whistleblower', 'hargrove', 'critical', 'key-evidence'],
  },
  {
    id: 'DIG-009',
    title: 'Browser History — Adrian Whitmore',
    category: 'phone-digital',
    format: 'digital',
    summary: 'Extracted browser history from the victim\'s computer.',
    content: `METROPOLITAN POLICE DEPARTMENT
DIGITAL FORENSICS UNIT — BROWSER HISTORY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

BROWSER HISTORY EXTRACT

Device: Desktop computer (crime scene)
Browser: Google Chrome
User: Adrian Whitmore

Date: September 17, 2024 (day of murder)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

TIME     | URL/SEARCH
---------|--------------------------------------------
08:00 AM | gmail.com — inbox
08:15 AM | sec.gov — "How to file whistleblower complaint"
08:30 AM | sec.gov — whistleblower protection rules
09:00 AM | Google: "forensic accountant whistleblower protection"
09:15 AM | Google: "Hargrove Associates news"
09:30 AM | county records — business entity search
09:45 AM | Google: "Meridian Holdings LLC registration"
10:00 AM | Google: "Apex Consulting Group Delaware"
10:30 AM | financial spreadsheet (local file opened)
11:00 AM | protonmail.com (encrypted email — cannot access)
02:00 PM | Google: "private investigator Daniel Voss"
02:15 PM | LinkedIn: Daniel Voss — Private Investigator
02:30 PM | Google: "Daniel Voss investigations reviews"
03:00 PM | voss-investigations.com
06:00 PM | Spotify: "${EASTER_EGGS.sharedSong}" (playing in background)
07:00 PM | financial spreadsheet (local file)
08:00 PM | sec.gov/whistleblower — submission portal
08:30 PM | Gmail — drafting email
08:45 PM | Google: "can you file SEC complaint on Sunday"

★ Last browser activity: 8:45 PM

NOTABLE:
• Adrian was actively researching Daniel Voss at 2:00 PM — 
  he knew someone was investigating him
• He was checking if he could submit to the SEC on Sunday 
  instead of waiting until Monday
• He was increasingly anxious about timing`,
    locked: false,
    keyClues: [
      'Adrian was researching Daniel Voss — knew he was being watched',
      'Actively preparing SEC submission on the day he was killed',
      'Tried to find if he could file on Sunday — sensed urgency',
      'Researched the shell companies Meridian Holdings and Apex Consulting',
      'Last activity at 8:45 PM — consistent with death ~9:15 PM'
    ],
    date: 'September 17, 2024',
    tags: ['browser', 'sec', 'voss', 'research', 'timeline'],
    hasEasterEgg: true,
  },
  {
    id: 'DIG-010',
    title: 'Browser History — Elena Whitmore',
    category: 'phone-digital',
    format: 'digital',
    summary: 'Extracted browser history from Elena Whitmore\'s iPad.',
    content: `METROPOLITAN POLICE DEPARTMENT
DIGITAL FORENSICS UNIT — BROWSER HISTORY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

BROWSER HISTORY EXTRACT

Device: iPad Air (recovered from living room)
Owner: Elena Whitmore
Browser: Safari

Date: September 17, 2024

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

TIME      | URL/SEARCH
----------|--------------------------------------------
09:00 AM  | Instagram
09:30 AM  | Google: "divorce attorney near me"
10:00 AM  | Google: "marital asset protection"
10:30 AM  | Pinterest — home decor
11:00 AM  | Google: "can spouse change will without telling you"
12:00 PM  | Ristorante Bella — reservation confirmation
02:00 PM  | Nordstrom online
03:00 PM  | Google: "life insurance payout after death of spouse"
03:15 PM  | Google: "does life insurance go to spouse or will"
04:00 PM  | Netflix

★★★ CRITICAL — POST-ARRIVAL HOME: ★★★

10:15 PM  | Google: "how is time of death determined"
10:20 PM  | Google: "body temperature after death"
10:25 PM  | Google: "does room temperature affect time of death estimate"
10:30 PM  | Google: "how to change thermostat remotely"

★★★ Elena searched HOW TIME OF DEATH IS DETERMINED at 10:15 PM ★★★

This is approximately 30 minutes after she arrived home 
(parking garage shows 9:43 PM entry — see SEC-005).

Why would Elena search this UNLESS she already knew Adrian 
was dead and was trying to understand — or manipulate — 
the time of death determination?

She did not call 911 until 11:47 PM — more than an hour 
after these searches.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

INTERPRETATION:

Elena Whitmore's browser history suggests she:
1. Was planning divorce and researching asset protection
2. Was aware of the life insurance policy
3. After arriving home and finding the body, she:
   a. Did NOT immediately call 911
   b. Researched time of death determination
   c. Possibly manipulated the thermostat
   d. Accessed the safe (tool marks — see FOR-009)
   e. Removed the will from the safe
   f. Finally called 911 nearly 2 hours after arriving home

This behavior is consistent with someone who found the body, 
recognized an opportunity, and took actions to benefit herself 
(removing the will, understanding/manipulating TOD evidence) 
before reporting the death.`,
    locked: false,
    keyClues: [
      'Elena searched "time of death" and "body temperature" at 10:15 PM',
      'Searched "does room temperature affect time of death estimate"',
      'Searched how to change thermostat remotely — she may have raised it',
      'Researched life insurance payout earlier that day',
      'She KNEW he was dead and delayed calling 911 for over an hour',
      'Behavior consistent with evidence tampering, NOT murder'
    ],
    date: 'September 17, 2024',
    tags: ['browser', 'elena', 'suspicious', 'time-of-death', 'thermostat', 'critical'],
  },
  {
    id: 'DIG-011',
    title: 'GPS Location Data — Daniel Voss',
    category: 'phone-digital',
    format: 'digital',
    summary: 'GPS tracking data from Daniel Voss\'s primary phone showing his movements on the day of the murder.',
    content: `METROPOLITAN POLICE DEPARTMENT
DIGITAL FORENSICS UNIT — GPS DATA ANALYSIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

GPS LOCATION TRACKING — Daniel Voss
Source: Primary phone (Google Location History)
Date: September 17, 2024

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

TIMELINE OF MOVEMENTS:

07:00 AM | Comfort Inn, 445 Commerce Blvd
          (Hotel room — see FIN-007)

07:15 AM | ATM — First National Bank, 440 Commerce Blvd
          (Cash withdrawal — see SEC-004)

08:00 AM | Comfort Inn (returned to room)

10:00 AM | Departed hotel

10:30 AM | Downtown area — various stops
          (Possibly surveillance/reconnaissance)

12:00 PM | Hargrove & Associates office building ★
          (45-minute stop)

01:00 PM | Lunch — diner on Main Street

02:30 PM | ★ Elderwood Drive area — FIRST PASS ★
          (Drove past Whitmore residence — 3 min stop)
          (Possible reconnaissance of the property)

03:00 PM | Returned to hotel

05:00 PM | Departed hotel

05:30 PM | Sporting goods store — 20 min stop
          (Possible glove purchase — receipt not found)

06:15 PM | Returned to hotel

07:30 PM | Departed hotel

07:45 PM | Gas station — Commerce & Oak intersection

08:15 PM | ★ Parked on Maple Street ★
          (3 blocks from 742 Elderwood Drive)
          (Car parked at 8:15 PM — see SEC-003)

08:15 PM | GPS goes STATIONARY at Maple Street
  to      | ★ Phone stayed in car ★
09:40 PM | (Voss likely left phone in vehicle 
          |  to avoid tracking while at crime scene)

09:40 PM | Movement resumes — departing Maple Street

09:55 PM | Returned to Comfort Inn

10:30 PM | Comfort Inn (remainder of night)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

★★★ KEY OBSERVATIONS:

1. Voss visited Hargrove & Associates office at noon — 
   meeting with Hargrove?

2. Voss did a drive-by of the Whitmore residence at 2:30 PM — 
   scouting the location

3. Voss parked 3 blocks from the Whitmore residence at 8:15 PM

4. His phone was STATIONARY from 8:15-9:40 PM — he left 
   the phone in the car while he walked to the crime scene

5. He departed at 9:40 PM — consistent with:
   — Arriving at Whitmore house ~8:35-8:40 PM (walk from car)
   — Committing murder at ~9:15 PM
   — Staging the scene (~15 min)
   — Returning to car by ~9:35-9:40 PM
   — Calling Hargrove on burner at 9:35 PM

6. The burner phone (DIG-004) shows a call at 9:35 PM 
   from the Elderwood area — confirming he was still 
   near the scene at that time`,
    locked: false,
    keyClues: [
      'Voss scouted the Whitmore house at 2:30 PM',
      'Parked 3 blocks away at 8:15 PM — walked to scene',
      'Phone stationary 8:15-9:40 PM — left in car to avoid tracking',
      'Departed at 9:40 PM — perfectly matches murder timeline',
      'Visited Hargrove\'s office at noon — received instructions?',
      'Timeline: arrive 8:40, kill 9:15, stage 15 min, leave 9:35-40'
    ],
    date: 'September 17, 2024',
    tags: ['gps', 'voss', 'location', 'timeline', 'critical', 'key-evidence'],
  },
  {
    id: 'DIG-012',
    title: 'Cell Tower Coverage Map',
    category: 'phone-digital',
    format: 'map',
    summary: 'Cell tower coverage map showing tower locations relevant to the case.',
    content: `METROPOLITAN POLICE DEPARTMENT
DIGITAL FORENSICS UNIT — CELL TOWER ANALYSIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CELL TOWER COVERAGE MAP — RELEVANT TOWERS

Case: 2024-0917

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

TOWER LOCATIONS:

Tower 14-B: Downtown / Commerce Blvd area
  — Covers: Hotels, businesses, Hargrove & Associates
  — Radius: ~0.5 mile
  — Connected devices on Sep 17: Voss's phones (AM, PM)

Tower 18-C: Residential North / Elderwood area
  — Covers: 742 Elderwood Drive and surrounding blocks
  — Radius: ~0.3 mile
  — Connected devices on Sep 17: Adrian (all day), 
    James (6-8 PM), Elena (after 9:43 PM)

Tower 22-A: Maple Street / South Elderwood
  — Covers: Maple Street, south approach to Elderwood
  — Radius: ~0.4 mile
  — ★ Voss's BURNER phone connected: 8:35 PM – 9:35 PM
  — This tower is the closest to both Maple Street 
    (where Voss parked) and the back alley behind 
    Elderwood Drive

Tower 25-D: Pete's Bar / Main Street area
  — Covers: Pete's Bar, Main Street shops
  — James's phone connected: 8:25 PM – 11:30 PM
  — ★ Confirms James was at Pete's Bar during murder

Tower 30-A: Restaurant District
  — Covers: Ristorante Bella and surrounding area
  — Elena's phone connected: 7:00 PM – 9:30 PM
  — ★ Confirms Elena was at dinner during actual murder

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

MAP LAYOUT (approximate):

     [Tower 18-C]
     742 Elderwood Dr ★ Crime Scene
          |
          | (back alley)
          |
     [Tower 22-A]
     Maple Street — Voss's car parked here
          |
          |
     [Tower 25-D]          [Tower 30-A]
     Pete's Bar            Ristorante Bella
     (James: 8:25 PM+)     (Elena: 7-9:30 PM)
          
          
     [Tower 14-B]
     Downtown / Comfort Inn
     (Voss's hotel)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SIGNIFICANCE:

• Tower data confirms ALL suspects' general locations
• James: AWAY from crime scene at time of murder ✓
• Elena: AWAY from crime scene at time of murder ✓
  (but returned at 9:43 PM — 30 min after murder)
• Voss's BURNER: AT the crime scene area at time of murder ★
• Voss's PRIMARY phone: Shows stationary on Maple Street 
  (left in car)`,
    locked: false,
    keyClues: [
      'Cell towers confirm James was at Pete\'s Bar during murder',
      'Cell towers confirm Elena was at restaurant during murder',
      'Voss\'s burner phone pinged at crime scene area 8:35-9:35 PM',
      'Voss left primary phone in car on Maple Street',
      'Only Voss has no alibi during the murder window'
    ],
    date: 'October 1, 2024',
    tags: ['cell-tower', 'map', 'location', 'alibis', 'voss'],
  },
];
