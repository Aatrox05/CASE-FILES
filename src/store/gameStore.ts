import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { get, set, del } from 'idb-keyval';
import { GameState, BoardPin, CaseState, CaseProgress } from '@/types';
import { EASTER_EGGS } from '@/data/config';
import { getCaseByNumber } from '@/cases';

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

const initialCaseState: CaseState = {
  viewedEvidence: [],
  unlockedEvidence: [],
  notebookContent: '',
  boardPins: [],
  bookmarks: [],
};

const initialState: Partial<GameState> = {
  currentCaseNumber: '001',
  unlockedCases: ['001'],
  caseStates: {
    '001': { ...initialCaseState }
  },
  caseProgress: {
    '001': { completed: false, completion: 0 }
  },
  isGameComplete: false,
  hasSeenIntro: false,
};

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      ...initialState as any,

      // Case Management
      setCurrentCase: (caseNumber: string) => set((state) => {
        const caseStates = { ...state.caseStates };
        const caseProgress = { ...state.caseProgress };
        
        if (!caseStates[caseNumber]) {
          caseStates[caseNumber] = { ...initialCaseState };
        }
        if (!caseProgress[caseNumber]) {
          caseProgress[caseNumber] = { completed: false, completion: 0 };
        }
        
        return { currentCaseNumber: caseNumber, caseStates, caseProgress };
      }),
      
      completeCase: (caseNumber: string) => set((state) => {
        const caseProgress = { ...state.caseProgress };
        caseProgress[caseNumber] = {
          ...caseProgress[caseNumber],
          completed: true,
          completedAt: Date.now(),
          completion: 100
        };

        const currentCase = getCaseByNumber(caseNumber);
        let unlockedCases = [...state.unlockedCases];
        
        if (currentCase?.unlocks && !unlockedCases.includes(currentCase.unlocks)) {
          unlockedCases.push(currentCase.unlocks);
        }

        // If this is the final case (e.g., 006), complete the game
        let isGameComplete = state.isGameComplete;
        if (caseNumber === '006') {
          isGameComplete = true;
        }

        return { caseProgress, unlockedCases, isGameComplete };
      }),

      // Board Pins
      addPin: (pin: Omit<BoardPin, 'id'>) => set((state) => {
        const caseState = state.caseStates[state.currentCaseNumber] || { ...initialCaseState };
        return {
          caseStates: {
            ...state.caseStates,
            [state.currentCaseNumber]: {
              ...caseState,
              boardPins: [...caseState.boardPins, { ...pin, id: `pin-${Date.now()}` }]
            }
          }
        };
      }),
      
      removePin: (id: string) => set((state) => {
        const caseState = state.caseStates[state.currentCaseNumber] || { ...initialCaseState };
        return {
          caseStates: {
            ...state.caseStates,
            [state.currentCaseNumber]: {
              ...caseState,
              boardPins: caseState.boardPins.filter((p) => p.id !== id)
            }
          }
        };
      }),
      
      updatePinPosition: (id: string, x: number, y: number) => set((state) => {
        const caseState = state.caseStates[state.currentCaseNumber] || { ...initialCaseState };
        return {
          caseStates: {
            ...state.caseStates,
            [state.currentCaseNumber]: {
              ...caseState,
              boardPins: caseState.boardPins.map((p) => 
                p.id === id ? { ...p, x, y } : p
              )
            }
          }
        };
      }),
      
      // Evidence Tracking
      markEvidenceViewed: (id: string) => set((state) => {
        const caseState = state.caseStates[state.currentCaseNumber] || { ...initialCaseState };
        
        if (!caseState.viewedEvidence.includes(id)) {
          const newViewed = [...caseState.viewedEvidence, id];
          const newUnlocked = [...caseState.unlockedEvidence];
          
          // Get current case evidence to check for unlocks
          const currentCase = getCaseByNumber(state.currentCaseNumber);
          const allCaseEvidence = currentCase?.evidence || [];
          
          allCaseEvidence.filter(e => e.locked).forEach(evidence => {
            if (evidence.unlockRequirements && !newUnlocked.includes(evidence.id)) {
              const hasAllReqs = evidence.unlockRequirements.every(req => newViewed.includes(req));
              if (hasAllReqs) {
                newUnlocked.push(evidence.id);
                console.log(`Unlocked: ${evidence.id}`);
              }
            }
          });
          
          // Also check for easter egg unlock if applicable
          if (id === 'DIG-009' && !newUnlocked.includes(EASTER_EGGS.secretFileId)) {
             newUnlocked.push(EASTER_EGGS.secretFileId);
          }
          
          // Update completion percentage
          const caseProgress = { ...state.caseProgress };
          const completion = Math.round((newViewed.length / Math.max(1, allCaseEvidence.length)) * 100);
          caseProgress[state.currentCaseNumber] = {
            ...(caseProgress[state.currentCaseNumber] || { completed: false }),
            completion
          };
          
          return {
            caseStates: {
              ...state.caseStates,
              [state.currentCaseNumber]: {
                ...caseState,
                viewedEvidence: newViewed,
                unlockedEvidence: newUnlocked
              }
            },
            caseProgress
          };
        }
        return state;
      }),
      
      unlockEvidence: (id: string) => set((state) => {
        const caseState = state.caseStates[state.currentCaseNumber] || { ...initialCaseState };
        if (!caseState.unlockedEvidence.includes(id)) {
          return {
            caseStates: {
              ...state.caseStates,
              [state.currentCaseNumber]: {
                ...caseState,
                unlockedEvidence: [...caseState.unlockedEvidence, id]
              }
            }
          };
        }
        return state;
      }),
      
      // Notebook
      updateNotebook: (content: string) => set((state) => {
        const caseState = state.caseStates[state.currentCaseNumber] || { ...initialCaseState };
        return {
          caseStates: {
            ...state.caseStates,
            [state.currentCaseNumber]: {
              ...caseState,
              notebookContent: content
            }
          }
        };
      }),
      
      // Bookmarks
      addBookmark: (id: string) => set((state) => {
        const caseState = state.caseStates[state.currentCaseNumber] || { ...initialCaseState };
        if (!caseState.bookmarks.includes(id)) {
          return {
            caseStates: {
              ...state.caseStates,
              [state.currentCaseNumber]: {
                ...caseState,
                bookmarks: [...caseState.bookmarks, id]
              }
            }
          };
        }
        return state;
      }),
      
      removeBookmark: (id: string) => set((state) => {
        const caseState = state.caseStates[state.currentCaseNumber] || { ...initialCaseState };
        return {
          caseStates: {
            ...state.caseStates,
            [state.currentCaseNumber]: {
              ...caseState,
              bookmarks: caseState.bookmarks.filter((b) => b !== id)
            }
          }
        };
      }),
      
      // Global Game State
      completeGame: () => set({ isGameComplete: true }),
      setHasSeenIntro: (val: boolean) => set({ hasSeenIntro: val }),
      resetGame: () => set((state) => ({ 
        currentCaseNumber: '001',
        unlockedCases: ['001'],
        caseStates: { '001': { ...initialCaseState } },
        caseProgress: { '001': { completed: false, completion: 0 } },
        isGameComplete: false,
        hasSeenIntro: state.hasSeenIntro // Preserve intro setting
      })),

      // Selectors
      getCurrentCaseState: () => {
        const state = get();
        return state.caseStates[state.currentCaseNumber] || { ...initialCaseState };
      },
      
      isCaseUnlocked: (caseNumber: string) => {
        return get().unlockedCases.includes(caseNumber);
      },
      
      isCaseCompleted: (caseNumber: string) => {
        return get().caseProgress[caseNumber]?.completed || false;
      }
    }),
    {
      name: 'case-files-storage', // unique name
      storage: createJSONStorage(() => idbStorage), // Use IndexedDB
    }
  )
);
