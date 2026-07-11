/**
 * CASE FILES — TypeScript Type Definitions
 */

/* ─── Case Types ─── */

export type CaseStatus = 'available' | 'locked' | 'completed';
export type CaseCategory = 'financial-crime' | 'investigative-journalism' | 'medical-mystery' | 'cyber-crime' | 'cold-case' | 'conspiracy';

export interface CaseBriefing {
  evidenceCount: number;
  suspectCount: number;
  crimeSceneCount: number;
}

export interface CaseEnding {
  /** Title shown on the ending screen (e.g., "WARRANT ISSUED FOR...") */
  headline: string;
  /** The congratulatory letter body */
  letter: string;
  /** Who signs the letter */
  signedBy: string;
  /** Their title */
  signerTitle: string;
}

export interface Case {
  id: string;
  number: string; // "001", "002", etc.
  title: string;
  victim: string;
  category: CaseCategory;
  difficulty: number; // 1-5
  estimatedTime: number; // in minutes
  status: CaseStatus;
  completion: number; // 0-100%
  synopsis: string;
  objectives: string[];
  unlocks?: string; // which case number this unlocks

  // All case-specific data
  story: string;
  victimData: any;
  suspects: Suspect[];
  witnesses: Witness[];
  timeline: TimelineEvent[];
  evidence: EvidenceItem[];
  solution: CaseSolution;
  briefing: CaseBriefing;
  ending: CaseEnding;

  // Crime scene data
  crimeScene: CrimeSceneData;
}

/* ─── Crime Scene Types ─── */

export interface CrimeSceneMarker {
  id: string;
  label: string;
  description: string;
  x: number;
  y: number;
  color: string;
  urgent?: boolean;
}

export interface CrimeSceneData {
  location: string;
  coordinates: string;
  timestamp: string;
  weather: string;
  description: string;
  markers: CrimeSceneMarker[];
}

/* ─── Evidence Types ─── */

export type EvidenceCategory =
  | 'crime-scene'
  | 'autopsy-medical'
  | 'forensics'
  | 'phone-digital'
  | 'financial'
  | 'documents'
  | 'security-location'
  | 'miscellaneous';

export type EvidenceFormat =
  | 'document'      // Police reports, medical records, typed documents
  | 'photograph'    // Crime scene photos, CCTV stills
  | 'handwritten'   // Letters, sticky notes
  | 'digital'       // Phone logs, chat messages, emails, browser history
  | 'financial'     // Bank statements, receipts
  | 'map'           // GPS routes, floor plans, maps
  | 'audio'         // Voice recordings, interrogations
  | 'forensic'      // Lab results, fingerprint cards, DNA reports
  | 'newspaper';    // News clippings

export interface EvidenceItem {
  id: string;
  title: string;
  category: EvidenceCategory;
  format: EvidenceFormat;
  summary: string;
  /** Full content — can be multi-paragraph, tables, structured text */
  content: string;
  /** Optional image path */
  imagePath?: string;
  /** Whether this evidence is initially locked */
  locked: boolean;
  /** Evidence IDs required to unlock this piece (all must be viewed) */
  unlockRequirements?: string[];
  /** Hint about what's needed to unlock (shown on locked evidence) */
  unlockHint?: string;
  /** Key clues the player should notice in this evidence */
  keyClues?: string[];
  /** Date/time associated with this evidence */
  date?: string;
  /** Tags for filtering/searching */
  tags: string[];
  /** Whether this evidence contains an Easter egg */
  hasEasterEgg?: boolean;
}

/* ─── Suspect Types ─── */

export interface Suspect {
  id: string;
  name: string;
  age: number;
  occupation: string;
  relationship: string;
  photo?: string;
  background: string;
  alibi: string;
  alibiVerified: boolean;
  connections: SuspectConnection[];
  redHerring: string;
  realRole: string;
  /** Whether this suspect is the actual killer */
  isKiller: boolean;
  /** Whether this suspect is a co-conspirator */
  isCoConspirator: boolean;
  keyDetails: string[];
  suspicionLevel: 'low' | 'medium' | 'high';
}

export interface SuspectConnection {
  suspectId: string;
  relationship: string;
  details: string;
}

/* ─── Witness Types ─── */

export interface Witness {
  id: string;
  name: string;
  role: string;
  relationship: string;
  statement: string;
  /** Whether this witness is fabricated */
  isFabricated: boolean;
  /** Whether their statement contains lies */
  containsLies: boolean;
  /** What the lies are (for internal tracking) */
  lies?: string[];
  /** Key information in their statement */
  keyInfo: string[];
  /** Date of statement */
  statementDate: string;
  /** Tags */
  tags: string[];
}

/* ─── Timeline Types ─── */

export interface TimelineEvent {
  id: string;
  time: string;
  date: string;
  description: string;
  /** Whether this is the true time or a false/reported time */
  isTrue: boolean;
  /** Source evidence for this event */
  sourceEvidence: string[];
  /** Which suspect/person this event relates to */
  relatedPerson?: string;
  category: 'victim' | 'suspect' | 'witness' | 'evidence' | 'police';
}

/* ─── Game State Types ─── */

export interface BoardPin {
  id: string;
  evidenceId: string;
  x: number;
  y: number;
  notes?: string;
}

/** Per-case saved state */
export interface CaseState {
  viewedEvidence: string[];
  unlockedEvidence: string[];
  bookmarks: string[];
  notebookContent: string;
  boardPins: BoardPin[];
}

/** Per-case progress tracking */
export interface CaseProgress {
  completed: boolean;
  completedAt?: number;
  completion: number; // 0-100
  // New fields for case stats
  timePlayed?: number; // in ms
  evidenceReviewed?: number;
  notebookEntries?: number;
  accuracy?: number;
  caseRank?: string;
}

export interface GameState {
  // Multi-case state
  currentCaseNumber: string;
  unlockedCases: string[];
  caseStates: Record<string, CaseState>;
  caseProgress: Record<string, CaseProgress>;

  // Global state
  isGameComplete: boolean;
  hasSeenIntro: boolean;

  // Actions — case management
  setCurrentCase: (caseNumber: string) => void;
  completeCase: (caseNumber: string) => void;

  // Actions — per-case (operate on current case)
  markEvidenceViewed: (id: string) => void;
  unlockEvidence: (id: string) => void;
  addBookmark: (id: string) => void;
  removeBookmark: (id: string) => void;
  updateNotebook: (content: string) => void;

  // Board Actions (per-case)
  addPin: (pin: Omit<BoardPin, 'id'>) => void;
  removePin: (id: string) => void;
  updatePinPosition: (id: string, x: number, y: number) => void;

  // Global actions
  completeGame: () => void;
  setHasSeenIntro: (val: boolean) => void;
  resetGame: () => void;

  // Selectors
  getCurrentCaseState: () => CaseState;
  isCaseUnlocked: (caseNumber: string) => boolean;
  isCaseCompleted: (caseNumber: string) => boolean;
}

/* ─── Evidence Board Types ─── */

export interface BoardNode {
  id: string;
  evidenceId?: string;
  type: 'evidence' | 'note' | 'suspect' | 'label';
  x: number;
  y: number;
  content?: string;
  color?: string;
  width: number;
  height: number;
}

export interface BoardConnection {
  id: string;
  fromId: string;
  toId: string;
  label?: string;
  color?: string;
}

export interface BoardState {
  nodes: BoardNode[];
  connections: BoardConnection[];
  zoom: number;
  panX: number;
  panY: number;
}

/* ─── Notebook Types ─── */

export interface NotebookEntry {
  id: string;
  content: string;
  createdAt: number;
  updatedAt: number;
  pinnedEvidence?: string[];
  category?: string;
}

/* ─── Solution Types ─── */

export interface CaseSolution {
  killerName: string;
  killerAliases: string[];  // acceptable name variations
  timeline: string;
  weapon: string;
  weaponAliases: string[];
  motive: string;
  motiveKeywords: string[];
  howItHappened: string;
  howKeywords: string[];
  requiredEvidence: string[];
  acceptableEvidence: string[];  // any 3 from this list is sufficient
}

/* ─── Submission Types ─── */

export interface PlayerSubmission {
  killerName: string;
  timeline: string;
  weapon: string;
  motive: string;
  howItHappened: string;
  evidencePiece1: string;
  evidencePiece2: string;
  evidencePiece3: string;
}

export interface SubmissionResult {
  correct: boolean;
  killerCorrect: boolean;
  weaponCorrect: boolean;
  motiveCorrect: boolean;
}
