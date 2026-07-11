import { Case } from '@/types';
import { ALL_EVIDENCE } from './evidence';
import { SUSPECTS } from './suspects';
import { WITNESSES } from './witnesses';
import { TIMELINE } from './timeline';
import { SOLUTION } from './solution';

export const CASE_001: Case = {
  id: 'case-001',
  number: '001',
  title: 'THE MANHATTAN CIPHER',
  victim: 'Dr. Elias Vance',
  category: 'financial-crime',
  difficulty: 3,
  estimatedTime: 90,
  status: 'available',
  completion: 0,
  synopsis:
    'A world-famous cryptographer is discovered murdered inside his Manhattan apartment. Every wall is covered with encrypted symbols, hidden messages, and impossible mathematical patterns. The victim was working on a classified intelligence project before disappearing for forty-eight hours. The recovered notebook suggests someone wanted a code that should never be decoded.',
  objectives: [
    'Secure the apartment',
    'Decode all encrypted notes',
    'Recover classified documents',
    'Identify the murderer',
    'Reveal the intelligence conspiracy',
  ],
  unlocks: '002',

  story: 'The Manhattan Cipher investigation begins with the discovery of Dr. Elias Vance\'s body in his apartment.',
  victimData: {
    name: 'Dr. Elias Vance',
    age: 52,
    occupation: 'Cryptographer',
    background:
      'Dr. Vance was a world-renowned cryptographer who specialized in classified intelligence work.',
  },
  suspects: SUSPECTS,
  witnesses: WITNESSES,
  timeline: TIMELINE,
  evidence: ALL_EVIDENCE,
  solution: SOLUTION,
  briefing: {
    evidenceCount: ALL_EVIDENCE.length,
    suspectCount: SUSPECTS.length,
    crimeSceneCount: 1,
  },
  ending: {
    headline: 'CIPHER SOLVED. CONSPIRACY EXPOSED.',
    letter: `I told the Chief you were the only one who could crack this case, and you proved me right. The cipher is solved, the conspiracy exposed, and the primary suspect is in custody.

Take some time off. You've earned it.

But keep your phone on. Because you know as well as I do... there's always another case.`,
    signedBy: 'Captain Morrison',
    signerTitle: 'Metropolitan Police Department',
  },
  crimeScene: {
    location: 'MANHATTAN, NY',
    coordinates: '40.7128° N, 74.0060° W',
    timestamp: '14 NOV 1992 - 02:44 AM',
    weather: '10°C / 50°F FOGGY',
    description: 'Manhattan apartment of Dr. Elias Vance',
    markers: [
      { id: 'A-1', label: 'ENCRYPTED NOTEBOOK', description: 'Classified notebook found on desk...', x: 25, y: 30, color: '#f3c06b', urgent: false },
      { id: 'A-2', label: 'CRYPTIC SYMBOLS', description: 'Walls covered in strange symbols', x: 70, y: 60, color: '#f3c06b', urgent: false },
      { id: 'C-2', label: 'BROKEN CIPHER WHEEL', description: 'Cipher wheel scattered on floor', x: 45, y: 45, color: '#606060', urgent: true }
    ]
  }
};
