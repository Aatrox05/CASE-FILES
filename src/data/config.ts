/**
 * CASE FILES — Personalization Configuration
 * 
 * Edit this file to customize the game for your special player.
 * All personal details, Easter eggs, and messages are configured here.
 */

export const PLAYER_CONFIG = {
  /** Primary nickname shown in welcome and ending */
  nickname: 'Cupcake',
  /** Heart emoji suffix */
  nicknameWithHeart: 'Cupcake ❤️',
  /** Alternate nickname (used in some Easter eggs) */
  altNickname: 'Sadu',

  /** Path to the player's favorite photo (shown in welcome screen) */
  welcomePhoto: '/assets/images/personal/welcome-photo.jpg',
  /** Path to the couple photo (shown in ending) */
  couplePhoto: '/assets/images/personal/couple-photo.jpg',

  /** Personal letter content shown after solving the case */
  personalLetter: `Dear Cupcake ❤️,

If you're reading this, it means you solved the case. I always knew you would.

I built this entire world for you — every clue, every suspect, every twist — because you deserve something as complex and beautiful as you are.

You are my favorite mystery, and the best discovery I've ever made.

I love you more than words in any case file could ever say.

Forever yours,
Kapil`,

  /** Final romantic message */
  finalMessage: 'Some mysteries are meant to be solved...\nBut my favorite discovery will always be finding you. ❤️',

  /** Credits */
  credits: 'Created with love by Kapil.',
} as const;

/**
 * Easter Eggs — Hidden personalizations woven into the game.
 * These appear naturally in evidence and never affect the mystery.
 * 
 * Update these values with your real shared memories!
 */
export const EASTER_EGGS = {
  /** Detective nickname used across the UI */
  detectiveNickname: 'Cupcake',

  /** Her birthday — used as a safe combination in evidence */
  birthday: '1402',  // e.g., February 14 → 1402

  /** A café or place you've both visited — appears in a witness statement */
  sharedCafe: 'The Rosewood Café',
  cafeName: 'The Rosewood Café',

  /** Her favorite animal or pet name — a suspect's pet */
  petName: 'Mochi',
  petType: 'cat',

  /** An inside joke — appears in a background newspaper */
  insideJoke: 'Local bakery wins award for world\'s best cupcakes',

  /** A meaningful street name — appears in evidence addresses */
  meaningfulStreet: 'Rosewood Lane',

  /** A meaningful date — appears in a document */
  meaningfulDate: 'March 15, 2023',

  /** A song or movie reference — appears in a suspect's browser history */
  sharedSong: 'Perfect — Ed Sheeran',

  /** Secret file unlocked via easter egg mechanism */
  secretFileId: 'MISC-EE-001',
} as const;

/**
 * Game Configuration
 */
export const GAME_CONFIG = {
  /** Case identifier */
  caseNumber: 'CASE #2024-0917',
  caseDisplayNumber: 'CASE 001',
  
  /** How many evidence pieces needed for correct submission */
  requiredEvidenceCount: 3,
  
  /** Auto-save interval in milliseconds */
  autoSaveInterval: 30000,
  
  /** Typewriter speed in ms per character */
  typewriterSpeed: 50,
  
  /** Total evidence count */
  totalEvidence: 70,
  totalSuspects: 10,
  totalWitnesses: 25,
} as const;
