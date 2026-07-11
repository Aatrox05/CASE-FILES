import { useGameStore } from './gameStore';
import { getCaseByNumber } from '@/cases';
import { Case } from '@/types';

export function useCaseData() {
  const { currentCaseNumber } = useGameStore();
  const caseData = getCaseByNumber(currentCaseNumber);

  if (!caseData) {
    throw new Error(`Case data not found for case number: ${currentCaseNumber}`);
  }

  return {
    caseData,
    evidence: caseData.evidence,
    suspects: caseData.suspects,
    witnesses: caseData.witnesses,
    timeline: caseData.timeline,
    solution: caseData.solution,
  };
}
