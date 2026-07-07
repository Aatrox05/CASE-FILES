import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { get, set, del } from 'idb-keyval';
import { GameState, BoardPin } from '@/types';
import { ALL_EVIDENCE } from '@/data/evidence';
import { EASTER_EGGS } from '@/data/config';

// Custom storage adapter using IndexedDB for handling larger state
const idbStorage = {
  getItem: async (name: string): Promise<string | null> => {
    const value = await get(name);
    return value || null;
  },
  setItem: async (name: string, value: string): Promise<void> => {
    await set(name, value);
  },
  removeItem: async (name: string): Promise<void> => {
    await del(name);
  },
};

const initialState: Omit<GameState, 'addPin' | 'removePin' | 'updatePinPosition' | 'markEvidenceViewed' | 'unlockEvidence' | 'updateNotebook' | 'addBookmark' | 'removeBookmark' | 'completeGame' | 'setHasSeenIntro' | 'resetGame'> = {
  viewedEvidence: [], // Stored as array of IDs for persistence
  unlockedEvidence: [],
  notebookContent: '',
  boardPins: [],
  bookmarks: [],
  isGameComplete: false,
  hasSeenIntro: false,
};

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      ...initialState,
      
      // Board Pins
      addPin: (pin: Omit<BoardPin, 'id'>) => set((state) => ({
        boardPins: [
          ...state.boardPins, 
          { ...pin, id: `pin-${Date.now()}` }
        ]
      })),
      
      removePin: (id: string) => set((state) => ({
        boardPins: state.boardPins.filter((p) => p.id !== id)
      })),
      
      updatePinPosition: (id: string, x: number, y: number) => set((state) => ({
        boardPins: state.boardPins.map((p) => 
          p.id === id ? { ...p, x, y } : p
        )
      })),
      
      // Evidence Tracking
      markEvidenceViewed: (id: string) => set((state) => {
        if (!state.viewedEvidence.includes(id)) {
          // Check for auto-unlocks
          const newViewed = [...state.viewedEvidence, id];
          const newUnlocked = [...state.unlockedEvidence];
          
          // Check all locked evidence to see if this view unlocks them
          ALL_EVIDENCE.filter(e => e.locked).forEach(evidence => {
            if (evidence.unlockRequirements && !newUnlocked.includes(evidence.id)) {
              const hasAllReqs = evidence.unlockRequirements.every(req => newViewed.includes(req));
              if (hasAllReqs) {
                newUnlocked.push(evidence.id);
                // In a real app, you might trigger a toast notification here
                console.log(`Unlocked: ${evidence.id}`);
              }
            }
          });
          
          // Also check for easter egg unlock
          if (id === 'DIG-009' && !newUnlocked.includes(EASTER_EGGS.secretFileId)) {
             // If they view the password file, unlock the secret file
             newUnlocked.push(EASTER_EGGS.secretFileId);
          }
          
          return { 
            viewedEvidence: newViewed,
            unlockedEvidence: newUnlocked
          };
        }
        return state;
      }),
      
      unlockEvidence: (id: string) => set((state) => {
        if (!state.unlockedEvidence.includes(id)) {
          return { unlockedEvidence: [...state.unlockedEvidence, id] };
        }
        return state;
      }),
      
      // Notebook
      updateNotebook: (content: string) => set({ notebookContent: content }),
      
      // Bookmarks
      addBookmark: (id: string) => set((state) => {
        if (!state.bookmarks.includes(id)) {
          return { bookmarks: [...state.bookmarks, id] };
        }
        return state;
      }),
      
      removeBookmark: (id: string) => set((state) => ({
        bookmarks: state.bookmarks.filter((b) => b !== id)
      })),
      
      // Game State
      completeGame: () => set({ isGameComplete: true }),
      setHasSeenIntro: (val: boolean) => set({ hasSeenIntro: val }),
      resetGame: () => set((state) => ({ ...initialState, hasSeenIntro: state.hasSeenIntro })),
    }),
    {
      name: 'case-files-storage', // unique name
      storage: createJSONStorage(() => idbStorage), // Use IndexedDB
    }
  )
);
