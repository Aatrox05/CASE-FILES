import { crimeSceneEvidence } from './crime-scene';
import { autopsyEvidence } from './autopsy';
import { forensicsEvidence } from './forensics';
import { digitalEvidence } from './digital';
import { financialEvidence } from './financial';
import { documentEvidence } from './documents';
import { securityEvidence } from './security-location';
import { miscellaneousEvidence } from './miscellaneous';

// Combine all evidence into a single array
export const ALL_EVIDENCE = [
  ...crimeSceneEvidence,
  ...autopsyEvidence,
  ...forensicsEvidence,
  ...digitalEvidence,
  ...financialEvidence,
  ...documentEvidence,
  ...securityEvidence,
  ...miscellaneousEvidence,
];

// Helper to get evidence by ID
export const getEvidenceById = (id: string) => {
  return ALL_EVIDENCE.find(e => e.id === id);
};

// Helper to get evidence by category
export const getEvidenceByCategory = (category: string) => {
  return ALL_EVIDENCE.filter(e => e.category === category);
};

// Export individual collections for convenience
export {
  crimeSceneEvidence,
  autopsyEvidence,
  forensicsEvidence,
  digitalEvidence,
  financialEvidence,
  documentEvidence,
  securityEvidence,
  miscellaneousEvidence,
};
