import { Case } from '@/types';
import { CASE_001 } from './001';
import { CASE_002 } from './002';
import { CASE_003 } from './003';
import { CASE_004 } from './004';
import { CASE_005 } from './005';
import { CASE_006 } from './006';

export const ALL_CASES: Case[] = [CASE_001, CASE_002, CASE_003, CASE_004, CASE_005, CASE_006];

export function getCaseByNumber(number: string): Case | undefined {
  return ALL_CASES.find((c) => c.number === number);
}
