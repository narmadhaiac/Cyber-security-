export interface PasswordAnalysis {
  length: number;
  hasLower: boolean;
  hasUpper: boolean;
  hasNumber: boolean;
  hasSpecial: boolean;
  score: number; // 0 to 4
  strength: 'Weak' | 'Medium' | 'Strong' | 'Very Strong';
  entropy: number;
  crackTimeSeconds: number;
  tips: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export enum AttackScenario {
  HUMAN = 'Human Guesses',
  DESKTOP = 'Standard Desktop',
  GPU_RIG = 'Fast GPU Rig',
  SUPERCOMPUTER = 'Supercomputer'
}

export const ATTACK_SPEEDS = {
  [AttackScenario.HUMAN]: 1, // 1 guess/sec
  [AttackScenario.DESKTOP]: 100_000_000, // 100 Million/sec
  [AttackScenario.GPU_RIG]: 100_000_000_000, // 100 Billion/sec
  [AttackScenario.SUPERCOMPUTER]: 100_000_000_000_000, // 100 Trillion/sec
};