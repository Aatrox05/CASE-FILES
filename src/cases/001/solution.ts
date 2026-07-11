import { CaseSolution } from '@/types';

/**
 * The official correct solution for the case.
 * Used to validate the player's final submission.
 */
export const SOLUTION: CaseSolution = {
  killerName: 'Daniel Voss',
  killerAliases: ['Voss', 'Daniel R. Voss', 'Dan Voss', 'PI Voss'],
  
  timeline: '9:15',
  
  weapon: '.38 revolver',
  weaponAliases: ['revolver', 'smith & wesson', 'adrian\'s gun', 'victims gun', '38 caliber', '38 special'],
  
  motive: 'Hargrove hired Voss to kill Adrian to stop him from whistleblowing to the SEC about the $3.2M embezzlement, which would have implicated Hargrove\'s daughter Sophie.',
  motiveKeywords: ['embezzlement', 'hargrove', 'sec', 'whistleblower', 'stop', 'silence', 'sophie'],
  
  howItHappened: 'Voss parked on Maple Street, walked down the back alley, entered through the unlocked back patio door, shot Adrian at his desk at 9:15 PM, staged the burglary by breaking the window from the inside and ransacking the desk, wiped the gun, turned up the thermostat, and left through the back door.',
  howKeywords: ['alley', 'back door', 'unlocked', 'staged', 'thermostat', 'window inside'],
  
  // The absolute core pieces that prove Voss did it for Hargrove
  requiredEvidence: [
    'FOR-003', // DNA on window glass (places Voss at scene)
    'DIG-004', // Burner phone (links Voss to Hargrove)
    'FIN-003', // H&A Audit Summary (proves motive)
  ],
  
  // Any 3 of these are acceptable to complete the puzzle if the core 3 aren't used perfectly
  acceptableEvidence: [
    'FOR-003', // DNA on window glass
    'DIG-004', // Burner phone
    'FIN-003', // H&A Audit
    'FOR-005', // Glass broken from inside (proves staging)
    'MED-003', // Thermostat TOD manipulation (proves 9:15 TOD)
    'SEC-005', // Garage log (proves Elena lied about arrival)
    'FIN-005', // Voss structured cash deposits (proves payment)
    'FIN-004', // Hargrove cash withdrawal
    'DIG-011', // Voss GPS data
    'FOR-002', // Fingerprint aging (clears James)
  ]
};
